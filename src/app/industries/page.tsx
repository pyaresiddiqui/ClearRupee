import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import IndustriesSection from "@/components/home/IndustriesSection";
import WhyClearRupee from "@/components/home/WhyClearRupee";
import CtaBand from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "ClearRupee serves e-commerce, retail, education, healthcare, travel, financial services, SMBs and enterprise businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        crumb="Industries"
        eyebrow="Industries We Serve"
        title="Payment Experiences for Every Kind of Business."
        description="ClearRupee adapts to the way different industries accept, collect and manage payments — from a single storefront to large, multi-location operations."
      >
        <Button href="/contact" size="lg" withArrow>
          Find the Right Fit
        </Button>
      </PageHeader>

      <IndustriesSection heading={false} />
      <WhyClearRupee />
      <CtaBand />
    </>
  );
}
