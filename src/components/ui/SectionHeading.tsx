import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  onDark = false,
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${alignment} ${
        align === "center" ? "mx-auto" : ""
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={
            onDark
              ? "inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-lime-300"
              : "eyebrow"
          }
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem] ${
          onDark ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base leading-relaxed sm:text-lg ${
            onDark ? "text-white/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
