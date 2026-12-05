import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/site";

type LogoProps = {
  variant?: "full" | "mark";
  onDark?: boolean;
  className?: string;
  priority?: boolean;
};

/**
 * Renders the official, supplied ClearRupee logo.
 * - "full"  → horizontal lockup (nav, light surfaces)
 * - "mark"  → standalone C symbol (compact / mobile / footer accent)
 * On dark surfaces the exact logo is placed on a clean white chip so the
 * original artwork and proportions are preserved without recolouring it.
 */
export default function Logo({
  variant = "full",
  onDark = false,
  className = "",
  priority = false,
}: LogoProps) {
  const isMark = variant === "mark";
  const src = isMark ? "/clearrupee-mark.png" : "/logo-clearrupee.webp";
  const width = isMark ? 44 : 180;
  const height = isMark ? 44 : 54;

  const image = (
    <Image
      src={src}
      alt={`${company.name} — ${company.tagline}`}
      width={width}
      height={height}
      priority={priority}
      className={isMark ? "h-full w-full object-contain" : "h-auto w-auto"}
    />
  );

  return (
    <Link
      href="/"
      aria-label={`${company.name} home`}
      className={`inline-flex items-center ${className}`}
    >
      {onDark ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl bg-white shadow-sm ${
            isMark ? "h-11 w-11 p-1.5" : "px-3 py-2"
          }`}
        >
          {image}
        </span>
      ) : (
        <span className={isMark ? "block h-11 w-11" : "block"}>{image}</span>
      )}
    </Link>
  );
}
