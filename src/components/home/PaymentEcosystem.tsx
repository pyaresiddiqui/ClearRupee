import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { ecosystem } from "@/lib/content";

export default function PaymentEcosystem() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Payment Ecosystem"
          title="Connected to the Payment Methods People Use."
          description="ClearRupee is designed to work across a familiar range of digital payment methods — so customers can pay the way they prefer."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystem.map((item, i) => (
            <Reveal key={item.label} delay={(i % 3) * 0.06}>
              <div className="group flex items-center gap-4 rounded-2xl border border-softgrey bg-offwhite p-5 transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-soft transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  <item.icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display font-bold text-charcoal">{item.label}</p>
                  <p className="text-xs text-muted">Supported payment method</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted">
          Payment method names are shown as generic categories. ClearRupee does
          not represent any third party as an official partner without a verified
          relationship.
        </p>
      </div>
    </section>
  );
}
