import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HelpCircle,
  LayoutDashboard,
  Lightbulb,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "ClearRupee resources — guides and information to help you understand digital payments, analytics and security.",
};

const resources = [
  {
    icon: Wallet,
    title: "Understanding Digital Payments",
    text: "A clear look at how modern digital payment experiences work for businesses.",
    href: "/solutions",
    cta: "Explore Solutions",
  },
  {
    icon: LayoutDashboard,
    title: "Payment Analytics Basics",
    text: "How structured payment data can turn into useful business insights.",
    href: "/products#management",
    cta: "See Payment Management",
  },
  {
    icon: ShieldCheck,
    title: "Payment Security Essentials",
    text: "The principles behind secure, responsible payment experiences.",
    href: "/solutions",
    cta: "Learn About Security",
  },
  {
    icon: Lightbulb,
    title: "Choosing the Right Setup",
    text: "Questions to consider when selecting a payment approach for your business.",
    href: "/industries",
    cta: "View Industries",
  },
  {
    icon: HelpCircle,
    title: "Common Questions",
    text: "Quick answers to the questions businesses ask most often.",
    href: "/faq",
    cta: "Read FAQ",
  },
  {
    icon: BookOpen,
    title: "Talk to Our Team",
    text: "Have a specific question? Our team is happy to help you figure it out.",
    href: "/contact",
    cta: "Get in Touch",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        crumb="Resources"
        eyebrow="Resources"
        title="Learn More About Digital Payments."
        description="Helpful information and guides to support your understanding of modern payment technology. This section will grow with new content over time."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="Browse Resources"
            title="Guides & Information"
            description="Start with the topics below, or reach out to our team with any question."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.06}>
                <Link
                  href={r.href}
                  className="group flex h-full flex-col rounded-3xl border border-softgrey bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <r.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {r.text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                    {r.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
