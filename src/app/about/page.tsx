import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  Compass,
  FileText,
  Hash,
  Heart,
  Mail,
  MapPin,
  Phone,
  Target,
  User,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import WhyClearRupee from "@/components/home/WhyClearRupee";
import CtaBand from "@/components/home/CtaBand";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "ClearRupee is a financial technology brand focused on modernising digital financial experiences through thoughtful, business-first payment solutions.",
};

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To simplify digital payments and make modern financial technology more accessible for businesses.",
  },
  {
    icon: Compass,
    title: "Our Vision",
    text: "To be a trusted financial technology brand known for thoughtful, dependable payment experiences.",
  },
  {
    icon: Heart,
    title: "Our Philosophy",
    text: "Financial technology should be transparent, considered and built around the people who use it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About Us"
        eyebrow="About ClearRupee"
        title="Building Better Financial Experiences."
        description="A financial technology brand focused on modernising digital financial experiences — through thoughtful solutions, modern digital experiences and a business-first approach."
      />

      {/* Intro */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-px grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-softgrey shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="A modern, professional office environment"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-charcoal sm:text-4xl">
              A Business-First Approach to Financial Technology.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                {company.name} is a financial technology brand focused on
                modernising digital financial experiences. We aim to make
                financial technology more accessible through thoughtful solutions,
                modern digital experiences and a business-first approach.
              </p>
              <p>
                We believe payments should feel simple and dependable — for the
                businesses that accept them and the customers who make them. That
                belief shapes how we design, build and support everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-offwhite py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="What Drives Us"
            title="Mission, Vision & Philosophy"
            description="The principles that keep us focused as we build modern financial experiences."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-softgrey bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="Leadership"
            title="Guided by a Business-First Vision."
            description="ClearRupee is led by its proprietor, with a focus on building dependable financial technology."
          />
          <Reveal>
            <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-softgrey bg-offwhite p-8 text-center sm:flex-row sm:text-left">
              <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-emerald-700 font-display text-2xl font-bold text-white">
                PK
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-charcoal">
                  {company.proprietor}
                </h3>
                <p className="mt-1 text-sm font-semibold text-emerald-600">
                  Proprietor, {company.name}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Leading ClearRupee with a commitment to simple, transparent and
                  dependable digital payment experiences for businesses.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Corporate information */}
      <section className="bg-offwhite py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="Corporate Information"
            title="Official Business Details"
            description="ClearRupee's registered business information."
          />
          <Reveal>
            <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-softgrey bg-white">
              <dl className="divide-y divide-softgrey">
                <InfoRow icon={Building2} label="Company / Brand Name" value={company.name} />
                <InfoRow icon={User} label="Proprietor" value={company.proprietor} />
                <InfoRow icon={Hash} label="GSTIN" value={company.gstin} />
                <InfoRow icon={Phone} label="Contact Number" value={company.phoneDisplay} href={company.phoneHref} />
                <InfoRow icon={Mail} label="Official Email" value={company.email} href={company.emailHref} />
                <InfoRow
                  icon={MapPin}
                  label="Registered Address"
                  value={company.address.full}
                />
                <InfoRow
                  icon={FileText}
                  label="Nature of Business"
                  value="Financial Technology — Digital Financial Services"
                />
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyClearRupee />
      <CtaBand />
    </>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Building2;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:gap-6">
      <dt className="flex items-center gap-3 text-sm font-medium text-muted sm:w-64 sm:shrink-0">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Icon className="h-4 w-4" />
        </span>
        {label}
      </dt>
      <dd className="text-sm font-semibold text-charcoal">
        {href ? (
          <a href={href} className="transition-colors hover:text-emerald-700">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
