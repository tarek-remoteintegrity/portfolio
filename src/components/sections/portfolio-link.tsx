import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { MotionLink } from "@/components/ui/motion-card";
import { personalInfo } from "@/config/personal-info";

const { portfolio } = personalInfo;

/** The single gateway to experience, projects and skills — the page's one bold accent. */
export function PortfolioLink() {
  return (
    <MotionLink
      href={portfolio.url}
      target="_blank"
      rel="noopener"
      className="group relative isolate flex flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-brand p-6 text-brand-foreground transition-[filter] duration-300 hover:brightness-110 focus-visible:outline-offset-4 sm:flex-row sm:items-end sm:p-9 lg:p-11"
    >
      {/* Echo of the hero's NFC rings, tucked into the corner */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 -z-10 hidden size-96 rounded-full border border-brand-foreground/10 sm:block"
      >
        <span className="absolute inset-12 rounded-full border border-brand-foreground/10" />
        <span className="absolute inset-24 rounded-full border border-brand-foreground/10" />
      </span>

      <div>
        <Eyebrow className="text-brand-foreground/60">Portfolio</Eyebrow>
        <p className="mt-3 flex items-center gap-2 text-[2rem] leading-none font-semibold tracking-[-0.04em] sm:text-5xl">
          View My Portfolio
          <ArrowUpRight
            className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-11"
            strokeWidth={2.25}
            aria-hidden
          />
        </p>
        <p className="mt-4 text-[15px] text-brand-foreground/70 sm:text-base">
          Experience, projects and skills live there.
        </p>
      </div>

      <span className="flex items-center justify-between gap-4 border-t border-brand-foreground/15 pt-5 sm:border-0 sm:pt-0">
        <span className="font-mono text-sm font-medium text-brand-foreground/75">
          {portfolio.label}
        </span>
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-foreground text-brand transition-transform duration-300 group-hover:scale-110"
          aria-hidden
        >
          <ArrowUpRight className="size-5" />
        </span>
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </MotionLink>
  );
}
