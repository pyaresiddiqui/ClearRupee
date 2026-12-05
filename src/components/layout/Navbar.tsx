"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { mainNav } from "@/lib/nav";
import { company } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-softgrey bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(7,91,59,0.04)]"
          : "border-b border-transparent bg-white"
      }`}
    >
      <nav className="container-px flex h-[72px] items-center justify-between gap-4">
        <Logo priority />

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-emerald-700"
                    : "text-charcoal/80 hover:text-emerald-700"
                }`}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openMenu === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>

              <AnimatePresence>
                {item.children && openMenu === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-softgrey bg-white p-2 shadow-card">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="group flex flex-col gap-0.5 rounded-xl px-3.5 py-3 transition-colors hover:bg-emerald-50"
                        >
                          <span className="text-sm font-semibold text-charcoal group-hover:text-emerald-700">
                            {child.label}
                          </span>
                          <span className="text-xs leading-relaxed text-muted">
                            {child.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/contact"
            className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-charcoal/80 transition-colors hover:text-emerald-700"
          >
            Contact Us
          </Link>
          <Button href="/contact" withArrow>
            Get in Touch
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-softgrey text-charcoal lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-softgrey bg-white lg:hidden"
          >
            <div className="container-px max-h-[calc(100vh-72px)] space-y-1 overflow-y-auto py-4">
              {mainNav.map((item) => (
                <div key={item.label} className="border-b border-softgrey/70 last:border-0">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenu((v) =>
                            v === item.label ? null : item.label,
                          )
                        }
                        className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold text-charcoal"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 text-muted transition-transform ${
                            mobileSubmenu === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileSubmenu === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pb-2"
                          >
                            <Link
                              href={item.href}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-emerald-700"
                            >
                              View all {item.label}
                            </Link>
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-emerald-50 hover:text-emerald-700"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-3.5 text-base font-semibold text-charcoal"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-3 pt-4">
                <Button href="/contact" size="lg" withArrow className="w-full">
                  Get in Touch
                </Button>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-softgrey px-5 py-3 text-sm font-semibold text-charcoal"
                >
                  <Phone className="h-4 w-4 text-emerald-600" />
                  {company.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
