import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import PaymentExperience from "@/components/home/PaymentExperience";
import HowItWorks from "@/components/home/HowItWorks";
import CtaBand from "@/components/home/CtaBand";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore ClearRupee's digital payment solutions — online payments, collections, gateway integration, UPI experiences and more.",
};

const highlights = [
  "Designed around real business workflows",
  "Familiar, trusted payment methods",
  "Clear visibility into every transaction",
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        crumb="Solutions"
        eyebrow="Our Solutions"
        title="Smarter Payment Solutions for Modern Businesses."
        description="A connected platform of digital payment experiences — built to help your business accept, collect and manage payments with confidence."
      >
        <Button href="/contact" size="lg" withArrow>
          Discuss Your Requirement
        </Button>
      </PageHeader>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="What We Offer"
            title="One Platform. Smarter Payment Experiences."
            description="Each solution is a configurable module. Available offerings are confirmed with your business during onboarding."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {solutions.map((item, i) => (
              <Reveal
                key={item.title}
                id={item.anchor}
                delay={(i % 2) * 0.06}
                className="scroll-mt-28"
              >
                <div className="group flex h-full gap-5 rounded-3xl border border-softgrey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-card sm:p-7">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <item.icon className="h-7 w-7" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-softgrey bg-offwhite p-5">
            <p className="text-center text-xs leading-relaxed text-muted">
              Solution categories shown here describe ClearRupee&apos;s areas of
              focus. Please contact us to confirm the specific solutions available
              and applicable to your business.
            </p>
          </div>

          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {highlights.map((h) => (
              <li key={h} className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/80">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Check className="h-3 w-3" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PaymentExperience />
      <HowItWorks />
      <CtaBand />
    </>
  );
}
