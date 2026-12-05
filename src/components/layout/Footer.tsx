import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { company } from "@/lib/site";
import { footerNav } from "@/lib/nav";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-lime-300">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-emerald-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-mesh-emerald opacity-60" />
      <div className="noise-overlay relative">
        <div className="container-px relative py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* Brand */}
            <div className="max-w-sm">
              <Logo onDark />
              <p className="mt-5 text-sm leading-relaxed text-white/70">
                {company.name} is a financial technology brand focused on
                modernising digital financial experiences — building thoughtful,
                business-first payment solutions for the evolving digital economy.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={company.phoneHref}
                  className="flex items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                    <Phone className="h-4 w-4 text-lime-300" />
                  </span>
                  {company.phoneDisplay}
                </a>
                <a
                  href={company.emailHref}
                  className="flex items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                    <Mail className="h-4 w-4 text-lime-300" />
                  </span>
                  {company.email}
                </a>
              </div>
            </div>

            <FooterColumn title="Quick Links" links={footerNav.quickLinks} />
            <FooterColumn title="Solutions" links={footerNav.solutions} />

            <div>
              <FooterColumn title="Legal" links={footerNav.legal} />
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-lime-300">
                Registered Office
              </h3>
              <p className="mt-4 flex gap-3 text-sm leading-relaxed text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                <span>{company.address.full}</span>
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Copyright © {company.copyrightYear} {company.name}. All Rights
              Reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>
                Proprietor:{" "}
                <span className="text-white/80">{company.proprietor}</span>
              </span>
              <span className="hidden text-white/30 sm:inline">•</span>
              <span>
                GSTIN: <span className="text-white/80">{company.gstin}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
