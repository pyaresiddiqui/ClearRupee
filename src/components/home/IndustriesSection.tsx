import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { industries } from "@/lib/content";

export default function IndustriesSection({
  heading = true,
}: {
  heading?: boolean;
}) {
  return (
    <section className="relative bg-offwhite py-20 lg:py-28">
      <div className="container-px">
        {heading && (
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Built for the Businesses That Keep India Moving."
            description="From growing storefronts to established enterprises, ClearRupee adapts to how different industries accept and manage payments."
          />
        )}

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <Reveal
              key={industry.title}
              id={industry.anchor}
              delay={(i % 4) * 0.06}
              className="scroll-mt-28"
            >
              <article className="group relative h-72 overflow-hidden rounded-3xl border border-softgrey">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-lime-400 group-hover:text-emerald-900">
                    <industry.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold">
                    {industry.title}
                  </h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {industry.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
