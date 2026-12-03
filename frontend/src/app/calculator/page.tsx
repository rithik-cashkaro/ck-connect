import type { Metadata } from "next";
import { Calculator } from "@/components/calculator";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Revenue calculator",
  description: "Estimate what a credit card offer could earn inside your product, with every assumption visible.",
};

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        label="Revenue calculator"
        title="What could cards earn in your product?"
        intro="Enter your monthly users, pick the closest product type and adjust the rates. The summary at the end is written to be forwarded."
      />
      <Container className="py-14">
        <Calculator />
      </Container>
    </>
  );
}
