import { Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { company } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="relative bg-white py-16 lg:py-24">
      <div className="container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-mesh-emerald px-6 py-14 text-center text-white sm:px-10 lg:px-16 lg:py-20">
            <div className="noise-overlay pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 rounded-full bg-lime-400/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-lime-300">
                Let’s Talk
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Ready to Build Better Financial Experiences?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75">
                Tell us about your business and what you are trying to achieve. Our
                team will help you explore the right payment approach.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/contact" variant="lime" size="lg" withArrow>
                  Get in Touch
                </Button>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-lime-300" />
                  {company.phoneDisplay}
                </a>
              </div>
              <a
                href={company.emailHref}
                className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-lime-300" />
                {company.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
