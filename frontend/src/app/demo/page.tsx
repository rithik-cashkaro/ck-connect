import type { Metadata } from "next";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { WidgetDemo } from "@/components/widget-demo";

export const metadata: Metadata = {
  title: "Live demo",
  description: "Click through the credit card journey your users would see, and the events your team would receive.",
};

export default function DemoPage() {
  return (
    <>
      <PageHero
        label="Live demo"
        title="See it as your user would"
        intro="Four screens. Only the first one is yours to build. The panel on the right shows what your team receives at each step."
      />
      <Container className="py-14">
        <WidgetDemo />
        <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-8">
          <ButtonLink href="/get-access">Open a sandbox</ButtonLink>
          <ButtonLink href="/calculator" variant="secondary">
            Estimate your revenue
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
