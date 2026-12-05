import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumb?: string;
  children?: ReactNode;
};

export default function PageHeader({
  eyebrow,
  title,
  description,
  crumb,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-offwhite">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-grid-emerald [background-size:44px_44px] opacity-30 [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]" />
      <div className="container-px relative py-16 lg:py-24">
        <nav className="flex items-center gap-1.5 text-sm text-muted">
          <Link href="/" className="transition-colors hover:text-emerald-700">
            Home
          </Link>
          {crumb && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-medium text-charcoal">{crumb}</span>
            </>
          )}
        </nav>

        <div className="mt-6 max-w-3xl">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
