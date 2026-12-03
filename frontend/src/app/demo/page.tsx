import type { Metadata } from "next";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { WidgetDemo } from "@/components/widget-demo";

export const metadata: Metadata = {
  title: "Live demo",
  description: "Click through the credit card journey your users would see, and the events your team would receive.",
};

export default function DemoPage() {
  return (
    <Container className="py-14 lg:py-20">
      <Eyebrow>Live demo</Eyebrow>
      <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        See it as your user would
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Four screens. Only the first one is yours to build. The panel on the right shows what your team receives at each
        step.
      </p>
      <div className="mt-10">
        <WidgetDemo />
      </div>
      <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-8">
        <ButtonLink href="/get-access">Open a sandbox</ButtonLink>
        <ButtonLink href="/calculator" variant="secondary">
          Estimate your revenue
        </ButtonLink>
      </div>
    </Container>
  );
}
