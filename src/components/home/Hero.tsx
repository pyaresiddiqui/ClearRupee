import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import HeroDashboard from "./HeroDashboard";

const trustPoints = [
  { icon: Zap, label: "Modern payment technology" },
  { icon: ShieldCheck, label: "Security-minded by design" },
  { icon: Sparkles, label: "Business-first experiences" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-offwhite">
      {/* Decorative backgrounds */}
      <div className="pointer-events-none absolute inset-0 bg-hero-radial" />
      <div className="pointer-events-none absolute inset-0 bg-grid-emerald [background-size:44px_44px] opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]" />
      <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />

      <div className="container-px relative grid gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:py-24">
        {/* Copy */}
        <div className="max-w-xl">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-500" />
              Digital Financial Services
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tight text-charcoal sm:text-5xl lg:text-[3.7rem]">
              Powering the Next Generation of{" "}
              <span className="text-gradient-emerald">Digital Payments.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Discover smarter financial technology designed to simplify payment
              experiences, connect businesses and support the evolving digital
              economy.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/solutions" size="lg" withArrow>
                Explore Our Solutions
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Talk to Our Team
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((t) => (
                <li
                  key={t.label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70"
                >
                  <t.icon className="h-4 w-4 text-emerald-600" />
                  {t.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual */}
        <div className="relative">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}
