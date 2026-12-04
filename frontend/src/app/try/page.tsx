import type { Metadata } from "next";
import { Suspense } from "react";
import { HostedJourney } from "@/components/hosted-journey";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hosted journey (sandbox)",
  robots: { index: false },
};

export default function TryPage() {
  return (
    <div className="paper">
      <Container className="py-12">
        <Suspense fallback={<div className="mx-auto h-[640px] w-full max-w-[380px] rounded-[28px] bg-surface" aria-busy="true" />}>
          <HostedJourney />
        </Suspense>
      </Container>
    </div>
  );
}
