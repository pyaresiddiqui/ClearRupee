import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection from "@/components/home/FaqSection";
import CtaBand from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to frequently asked questions about ClearRupee and its digital financial services.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        crumb="FAQ"
        eyebrow="Help Centre"
        title="Frequently Asked Questions."
        description="Everything you need to know about ClearRupee and how we work with businesses. Can’t find an answer? Our team is happy to help."
      />
      <FaqSection compact />
      <CtaBand />
    </>
  );
}
