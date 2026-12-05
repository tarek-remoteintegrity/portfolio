import { ContactCard } from "@/components/ui/contact-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  countMissingDetails,
  getContactLinks,
  showPlaceholders,
  type ContactLink,
} from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Groups of 3 / 6 fill three columns; everything else uses two wider columns
 * so long handles (e.g. "@abdullah-al-momin-tarek") are never truncated.
 */
function wideColumns(count: number) {
  return count % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2";
}

function LinkGroup({
  title,
  links,
  index,
  tone,
}: {
  title: string;
  links: ContactLink[];
  index: number;
  tone?: "brand" | "neutral";
}) {
  if (links.length === 0) return null;
  return (
    <div className="animate-enter" style={{ "--i": index } as React.CSSProperties}>
      <Eyebrow as="h3" className="mb-3">
        {title}
      </Eyebrow>
      <ul className={cn("grid gap-2.5 sm:grid-cols-2", wideColumns(links.length))}>
        {links.map((link) => (
          <li key={link.id}>
            <ContactCard link={link} tone={tone} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Connect() {
  const { direct, social } = getContactLinks();
  const missing = countMissingDetails();

  if (direct.length === 0 && social.length === 0) return null;

  return (
    <section id="connect" aria-labelledby="connect-title" className="scroll-mt-8">
      <div className="animate-enter [--i:5]">
        <Eyebrow>Contact</Eyebrow>
        <h2
          id="connect-title"
          className="mt-2 text-[2rem] leading-tight font-semibold tracking-[-0.04em] text-foreground sm:text-[2.5rem]"
        >
          Let&apos;s connect
          <span className="text-brand" aria-hidden>
            .
          </span>
        </h2>
      </div>

      {showPlaceholders && missing > 0 && (
        <p className="mt-5 rounded-xl border border-dashed border-brand/40 bg-brand/5 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-brand">Dev preview · </span>
          {missing} contact {missing === 1 ? "detail is" : "details are"} not set yet. Dashed
          items are hidden in production until you add them to{" "}
          <code className="font-mono text-xs text-foreground">src/config/personal-info.ts</code>.
        </p>
      )}

      <div className="mt-7 space-y-8">
        <LinkGroup title="Direct" links={direct} index={6} tone="brand" />
        <LinkGroup title="Social" links={social} index={7} />
      </div>
    </section>
  );
}
