import type { Metadata } from "next";
import { SandboxConsole } from "@/components/sandbox-console";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sandbox",
  description: "Test CashKaro Connect end to end with live card matching and simulated bank decisions.",
  robots: { index: false },
};

export default function SandboxPage() {
  return (
    <>
      <PageHero
        label="Sandbox"
        title="Run the whole loop on test data"
        intro="Live card matching from Great.cards, test applications, simulated bank decisions and the events your team would receive."
      />
      <Container className="py-14">
        <SandboxConsole />
      </Container>
    </>
  );
}
