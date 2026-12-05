import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonialsPlaceholder } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="relative bg-offwhite py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Businesses Will Say About ClearRupee."
          description="This section is ready to showcase genuine customer feedback. The entries below are editable placeholders shown for layout only."
        />

        <div className="mx-auto mt-6 w-fit rounded-full border border-lime-300 bg-lime-100 px-4 py-1.5 text-center text-xs font-semibold text-lime-700">
          Placeholder content — replace with verified testimonials before publishing
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonialsPlaceholder.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl border border-dashed border-emerald-200 bg-white p-7">
                <Quote className="h-8 w-8 text-lime-400" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-softgrey pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 font-display text-sm font-bold text-emerald-700">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
