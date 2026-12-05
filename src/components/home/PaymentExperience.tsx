import {
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const points = [
  {
    title: "Familiar payment methods",
    desc: "Offer UPI, cards, net banking and wallets in one clean, consistent flow.",
  },
  {
    title: "Clear transaction states",
    desc: "Customers always know what is happening — from initiation to confirmation.",
  },
  {
    title: "Checkout that converts",
    desc: "Thoughtful design reduces friction so more payments reach completion.",
  },
];

const methods = [
  { icon: Smartphone, label: "UPI", active: true },
  { icon: CreditCard, label: "Card" },
  { icon: Landmark, label: "Net Banking" },
  { icon: Wallet, label: "Wallet" },
];

export default function PaymentExperience() {
  return (
    <section className="relative overflow-hidden bg-offwhite py-20 lg:py-28">
      <div className="container-px grid gap-14 lg:grid-cols-2 lg:items-center">
        {/* Copy */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Payment Experience"
            title="Payments Designed Around Your Business."
            description="A modern checkout experience that feels effortless for your customers and dependable for your business — with clear confirmation at every step."
          />
          <ul className="mt-9 space-y-5">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08}>
                <div className="flex gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-charcoal">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Checkout mockup */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-hero-radial blur-xl" />
            <div className="overflow-hidden rounded-3xl border border-softgrey bg-white shadow-float">
              {/* Header */}
              <div className="flex items-center justify-between bg-emerald-950 px-6 py-5 text-white">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Lock className="h-4 w-4 text-lime-300" />
                  Secure Checkout
                </div>
                <span className="text-xs text-white/60">ClearRupee</span>
              </div>

              {/* Amount */}
              <div className="px-6 pt-6 text-center">
                <p className="text-xs uppercase tracking-wide text-muted">
                  Amount Payable
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-charcoal">
                  ₹ 2,499
                  <span className="text-base font-semibold text-muted">.00</span>
                </p>
                <p className="mt-1 text-xs text-muted">Order #CR-20481 · Demo</p>
              </div>

              {/* Methods */}
              <div className="grid grid-cols-4 gap-2 px-6 pt-6">
                {methods.map((m) => (
                  <div
                    key={m.label}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-center ${
                      m.active
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-softgrey text-muted"
                    }`}
                  >
                    <m.icon className="h-5 w-5" />
                    <span className="text-[11px] font-medium">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* UPI field */}
              <div className="px-6 pt-5">
                <label className="text-xs font-medium text-charcoal">
                  Enter UPI ID
                </label>
                <div className="mt-1.5 flex items-center justify-between rounded-xl border border-softgrey bg-offwhite px-4 py-3">
                  <span className="text-sm text-charcoal">yourname@upi</span>
                  <span className="rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                    Verify
                  </span>
                </div>
              </div>

              {/* Confirmation state */}
              <div className="mx-6 mt-5 flex items-center gap-3 rounded-2xl bg-emerald-600 px-4 py-3.5 text-white">
                <CheckCircle2 className="h-6 w-6 text-lime-300" />
                <div>
                  <p className="text-sm font-semibold">Payment Confirmed</p>
                  <p className="text-xs text-white/75">Transaction completed securely</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 px-6 py-5 text-xs text-muted">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Security-minded payment experience
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
