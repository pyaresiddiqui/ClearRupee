import type { Metadata } from "next";
import { Hash, LifeBuoy, Mail, MapPin, Phone, User } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with ClearRupee. Share your business requirement and our team will help you explore the right payment approach.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact Us"
        eyebrow="Contact Us"
        title="Let’s Build Better Financial Experiences."
        description="Tell us about your business and what you’re trying to achieve. Our team will get back to you to understand your requirement and discuss suitable options."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-px grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Info */}
          <div>
            <h2 className="font-display text-2xl font-bold text-charcoal">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Reach us directly using the details below, or send an enquiry through
              the form and we’ll follow up with you.
            </p>

            <div className="mt-8 space-y-4">
              <ContactCard icon={Phone} label="Call Us" value={company.phoneDisplay} href={company.phoneHref} />
              <ContactCard icon={Mail} label="Email Us" value={company.email} href={company.emailHref} />
              <ContactCard icon={MapPin} label="Registered Office" value={company.address.full} />
            </div>

            <div className="mt-8 rounded-3xl border border-softgrey bg-offwhite p-6">
              <h3 className="font-display text-base font-bold text-charcoal">
                Business Details
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-emerald-600" />
                  <dt className="text-muted">Proprietor:</dt>
                  <dd className="font-semibold text-charcoal">{company.proprietor}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <Hash className="h-4 w-4 text-emerald-600" />
                  <dt className="text-muted">GSTIN:</dt>
                  <dd className="font-semibold text-charcoal">{company.gstin}</dd>
                </div>
              </dl>
            </div>

            <div
              id="grievance"
              className="mt-6 scroll-mt-28 rounded-3xl border border-softgrey bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <LifeBuoy className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-bold text-charcoal">
                  Grievance & Support
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                For any support request, concern or grievance, please contact us at{" "}
                <a href={company.emailHref} className="font-semibold text-emerald-700">
                  {company.email}
                </a>{" "}
                or call{" "}
                <a href={company.phoneHref} className="font-semibold text-emerald-700">
                  {company.phoneDisplay}
                </a>
                . We aim to respond to every message we receive.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-softgrey bg-white p-5 transition-colors hover:border-emerald-200">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-charcoal">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}
