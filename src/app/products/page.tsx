import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import AnalyticsDashboard from "@/components/home/AnalyticsDashboard";
import CtaBand from "@/components/home/CtaBand";
import { products } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "ClearRupee products — Payment Links, QR-based payments, a merchant payment suite and payment management tools.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumb="Products"
        eyebrow="Products"
        title="Practical Payment Products, Thoughtfully Designed."
        description="Tools that help businesses request, accept and manage payments — simple to start with, and built to grow with you."
      >
        <Button href="/contact" size="lg" withArrow>
          Request a Walkthrough
        </Button>
      </PageHeader>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="Explore Products"
            title="Everything You Need to Get Paid."
            description="A focused product set covering the most common ways businesses collect digital payments."
          />
          <div className="mt-14 space-y-5">
            {products.map((item, i) => (
              <Reveal
                key={item.title}
                id={item.anchor}
                delay={0.04}
                className="scroll-mt-28"
              >
                <div className="group grid gap-6 rounded-3xl border border-softgrey bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-card sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <item.icon className="h-8 w-8" />
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-bold text-charcoal">
                        {item.title}
                      </h3>
                      <span className="rounded-full bg-lime-100 px-2.5 py-0.5 text-[11px] font-semibold text-lime-700">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                  <Button href="/contact" variant="secondary" className="shrink-0">
                    Enquire
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted">
            Product availability may vary. Please contact ClearRupee to confirm
            which products are available and suitable for your business.
          </p>
        </div>
      </section>

      <AnalyticsDashboard />
      <CtaBand />
    </>
  );
}
