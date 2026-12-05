import Image from "next/image";
import { Compass, Target } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function AboutPreview() {
  return (
    <section className="relative bg-offwhite py-20 lg:py-28">
      <div className="container-px grid gap-14 lg:grid-cols-2 lg:items-center">
        {/* Visual */}
        <Reveal>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-softgrey shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="A business team collaborating in a modern office"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden max-w-[220px] rounded-2xl border border-softgrey bg-white p-5 shadow-float sm:block">
              <p className="font-display text-sm font-bold text-charcoal">
                Business-first mindset
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                We design financial technology around real business needs.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <span className="eyebrow">About ClearRupee</span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-charcoal sm:text-4xl lg:text-[2.6rem]">
            Building Better Financial Experiences.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            ClearRupee is a financial technology brand focused on modernising
            digital financial experiences. We aim to make financial technology
            more accessible through thoughtful solutions, modern digital
            experiences and a business-first approach.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-softgrey bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Target className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display font-bold text-charcoal">Our Mission</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                To simplify digital payments and make modern financial technology
                more accessible for businesses.
              </p>
            </div>
            <div className="rounded-2xl border border-softgrey bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-100 text-lime-700">
                <Compass className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display font-bold text-charcoal">Our Vision</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                To be a trusted financial technology brand known for thoughtful,
                dependable payment experiences.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Button href="/about" withArrow>
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
