const faqs = [
  {
    q: "What do we have to build?",
    a: "As little as a link. The hosted page needs no engineering. The embedded widget is one snippet plus a decision on where it appears. The full API is there if you want your own screens.",
  },
  {
    q: "Do we need agreements with banks?",
    a: "No. You sign one agreement with us. We hold the issuer relationships and manage their approval of your platform as a new source.",
  },
  {
    q: "Who handles rejected applications and support?",
    a: "We do. Users see cards they have a fair chance of getting, and our team answers every application query. Your support team is not in the loop unless you want to be.",
  },
  {
    q: "What user data do you need from us?",
    a: "By default, nothing from your systems. Users enter their details in the Connect journey and give consent there. If you want to prefill fields, we agree the fields and the consent wording with your legal team first.",
  },
  {
    q: "How do we earn?",
    a: "You earn a share of the issuer payout for every approved card. Commercials are agreed per partner and depend on volume and user profile. Talk to us for terms.",
  },
  {
    q: "How long does it take to go live?",
    a: "The sandbox opens immediately. Going live depends on your legal review and on issuer approval of your platform. We give you a dated plan after the first call.",
  },
  {
    q: "Is it only credit cards?",
    a: "Cards come first. Loans, travel and shopping cashback are planned for existing partners after that.",
  },
  {
    q: "Can independent developers use it?",
    a: "Anyone with a work email can open a sandbox and build against test data. Live access is for registered businesses.",
  },
] as const;

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {faqs.map((item, i) => (
        <details key={item.q} className="group" open={i === 0}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-lg font-semibold text-ink marker:hidden sm:px-6">
            <span>{item.q}</span>
            <span aria-hidden="true" className="font-mono text-xl text-brand group-open:hidden">
              +
            </span>
            <span aria-hidden="true" className="hidden font-mono text-xl text-brand group-open:inline">
              −
            </span>
          </summary>
          <p className="max-w-3xl px-5 pb-5 text-base leading-relaxed text-muted sm:px-6">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
