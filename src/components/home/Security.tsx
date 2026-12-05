import { ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { securityTopics } from "@/lib/content";

export default function Security() {
  return (
    <section className="relative overflow-hidden bg-emerald-950 py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-emerald opacity-70" />
      <div className="noise-overlay relative">
        <div className="container-px relative">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-lime-300">
                Security & Trust
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Trust Is at the Heart of Every Transaction.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
                We build our payment experiences around care, responsibility and
                respect for the people and businesses who use them.
              </p>
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-emerald-900">
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <p className="text-sm leading-relaxed text-white/75">
                  Security-minded practices are considered across our payment
                  flows, from how data is handled to how transactions are
                  reviewed.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {securityTopics.map((topic, i) => (
                <Reveal key={topic.title} delay={(i % 2) * 0.08}>
                  <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-lime-400/40 hover:bg-white/[0.08]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lime-300">
                      <topic.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {topic.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
