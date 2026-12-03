import type { Metadata } from "next";
import { Calculator } from "@/components/calculator";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Revenue calculator",
  description: "Estimate what a credit card offer could earn inside your product, with every assumption visible.",
};

export default function CalculatorPage() {
  return (
    <Container className="py-14 lg:py-20">
      <Eyebrow>Revenue calculator</Eyebrow>
      <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        What could cards earn in your product?
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Enter your monthly users, pick the closest product type and adjust the rates. The summary at the end is written
        to be forwarded.
      </p>
      <div className="mt-10">
        <Calculator />
      </div>
    </Container>
  );
}
