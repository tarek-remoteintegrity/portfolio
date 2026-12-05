import { ArrowUpRight } from "lucide-react";

import { CopyButton } from "@/components/ui/copy-button";
import { MotionCard } from "@/components/ui/motion-card";
import type { ContactLink } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

const iconTile =
  "flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background";

export function ContactCard({
  link,
  tone = "neutral",
}: {
  link: ContactLink;
  /** `brand` highlights primary ways to reach out (email, WhatsApp). */
  tone?: "brand" | "neutral";
}) {
  const Icon = link.icon;

  if (link.href === null) {
    return <PlaceholderCard link={link} />;
  }

  return (
    <MotionCard
      className={cn(
        "group relative flex min-h-[4.5rem] items-center gap-3.5 rounded-2xl border border-border bg-surface py-3 pr-2 pl-3.5",
        "transition-[background-color,border-color] duration-200 hover:bg-surface-2",
        tone === "brand" ? "min-h-20 hover:border-brand/45" : "hover:border-border-strong",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring",
      )}
    >
      <span
        className={cn(
          iconTile,
          "transition-colors duration-200",
          tone === "brand"
            ? "border-brand/25 bg-brand/10 text-brand group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground"
            : "text-muted-foreground group-hover:border-border-strong group-hover:text-brand",
        )}
      >
        <Icon className="size-[18px]" aria-hidden />
      </span>

      <a
        href={link.href}
        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="min-w-0 flex-1 outline-none after:absolute after:inset-0 after:rounded-2xl"
      >
        <span className="block text-[15px] leading-tight font-medium text-foreground">
          {link.label}
        </span>
        <span className="mt-1 block truncate text-sm text-muted-foreground">{link.value}</span>
        {link.external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>

      {link.copyValue && (
        <CopyButton value={link.copyValue} label={link.copyLabel ?? link.label} />
      )}

      <span className="flex size-10 shrink-0 items-center justify-center" aria-hidden>
        <ArrowUpRight
          className="size-4 text-subtle-foreground transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
        />
      </span>
    </MotionCard>
  );
}

/** Dev-only: makes a missing value obvious without ever shipping a fake link. */
function PlaceholderCard({ link }: { link: ContactLink }) {
  const Icon = link.icon;
  return (
    <div
      aria-disabled
      className="flex min-h-[4.5rem] items-center gap-3.5 rounded-2xl border border-dashed border-border-strong py-3 pr-4 pl-3.5"
    >
      <span className={cn(iconTile, "border-dashed text-subtle-foreground")}>
        <Icon className="size-[18px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] leading-tight font-medium text-muted-foreground">
          {link.label}
        </span>
        <span className="mt-1 block truncate font-mono text-xs text-subtle-foreground">
          {link.value}
        </span>
      </span>
    </div>
  );
}
