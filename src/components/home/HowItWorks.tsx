import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { steps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="A Clear Path From First Payment to Insight."
          description="A simple, structured process designed to get your business moving — and keep it informed."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent lg:block" />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.1}>
                <div className="relative text-center lg:text-left">
                  <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 font-display text-lg font-bold text-white shadow-soft lg:mx-0">
                    {step.number}
                    <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
                      <span className="inline-flex h-full w-full rounded-full bg-lime-400" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
