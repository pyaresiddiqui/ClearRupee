import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { solutions } from "@/lib/content";

export default function SolutionsSection() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Our Platform"
          title="One Platform. Smarter Payment Experiences."
          description="A connected set of payment solutions designed to help your business accept, collect and manage digital payments with confidence."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={item.title}
                delay={(i % 3) * 0.06}
                className={featured ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
              >
                <Link
                  href={`/solutions#${item.anchor}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-softgrey p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-card ${
                    featured
                      ? "bg-mesh-emerald text-white lg:min-h-[320px]"
                      : "bg-white"
                  }`}
                >
                  {featured && (
                    <div className="noise-overlay pointer-events-none absolute inset-0" />
                  )}
                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
                      featured
                        ? "bg-white/10 text-lime-300"
                        : "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
                    } transition-colors`}
                  >
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h3
                    className={`relative mt-5 font-display text-lg font-bold ${
                      featured ? "text-white" : "text-charcoal"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`relative mt-2 flex-1 text-sm leading-relaxed ${
                      featured ? "text-white/75" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>
                  <span
                    className={`relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
                      featured ? "text-lime-300" : "text-emerald-600"
                    }`}
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
