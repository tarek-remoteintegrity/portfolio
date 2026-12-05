import Link from "next/link";

import { LocalTime } from "@/components/layout/local-time";
import { personalInfo } from "@/config/personal-info";

const { site, location } = personalInfo;

export function Wordmark() {
  const [first, ...rest] = site.domain.split(".");
  return (
    <span className="font-mono text-sm font-medium tracking-tight text-foreground">
      {first}
      <span className="text-brand">.</span>
      {rest.join(".")}
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="animate-enter flex h-16 items-center justify-between">
      <Link
        href="/"
        aria-label={`${site.domain} — home`}
        className="-mx-2 inline-flex h-11 items-center rounded-lg px-2"
      >
        <Wordmark />
      </Link>
      <LocalTime timeZone={location.timeZone} place={location.label} />
    </header>
  );
}
