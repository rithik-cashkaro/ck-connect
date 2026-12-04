// Minimal MCP (Streamable HTTP) client for the Great.cards server.
// Only what the sandbox needs: one tool call per request, no auth.
const MCP_URL = Deno.env.get("GREAT_CARDS_MCP_URL") ?? "https://bk-api.bankkaro.com/mcp";
const PROTOCOL = "2025-06-18";

async function post(body: unknown, sessionId?: string): Promise<{ data: any; sessionId?: string }> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "MCP-Protocol-Version": PROTOCOL,
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  });
  const sid = res.headers.get("mcp-session-id") ?? sessionId;
  if (res.status === 202 || res.status === 204) return { data: null, sessionId: sid };
  if (!res.ok) throw new Error(`Great.cards MCP HTTP ${res.status}`);
  const text = await res.text();
  if ((res.headers.get("content-type") ?? "").includes("text/event-stream")) {
    // Take the last JSON-RPC message carried in a `data:` line.
    const lines = text.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    const last = lines[lines.length - 1];
    return { data: last ? JSON.parse(last.slice(5).trim()) : null, sessionId: sid };
  }
  return { data: text ? JSON.parse(text) : null, sessionId: sid };
}

export async function callTool(name: string, args: Record<string, unknown>): Promise<any> {
  const init = await post({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: "ck-connect-sandbox", version: "0.1.0" } },
  });
  await post({ jsonrpc: "2.0", method: "notifications/initialized" }, init.sessionId).catch(() => null);
  const res = await post({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name, arguments: args } }, init.sessionId);
  if (res.data?.error) throw new Error(res.data.error.message ?? "Great.cards MCP error");
  const text = res.data?.result?.content?.find((c: any) => c.type === "text")?.text;
  if (!text) throw new Error("Great.cards MCP returned no content");
  return JSON.parse(text);
}
