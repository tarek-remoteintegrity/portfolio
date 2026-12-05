import { Mail } from "lucide-react";

import { Wordmark } from "@/components/layout/site-header";
import { personalInfo } from "@/config/personal-info";
import { getConfiguredSocialLinks } from "@/lib/contact-links";

const { contact, site, name } = personalInfo;

export function SiteFooter() {
  const socials = getConfiguredSocialLinks();

  return (
    <footer className="mt-16 flex flex-col-reverse items-center gap-5 border-t border-border py-8 sm:mt-20 sm:flex-row sm:justify-between">
      <p className="flex items-center gap-2 text-sm text-subtle-foreground">
        <span>© 2026 {name.display}</span>
        <span aria-hidden>·</span>
        <a
          href={site.url}
          className="-mx-1.5 inline-flex h-10 items-center rounded-lg px-1.5 transition-opacity hover:opacity-80"
        >
          <Wordmark />
        </a>
      </p>

      {(contact.email || socials.length > 0) && (
        <nav aria-label="Contact and social" className="flex flex-wrap items-center justify-center gap-1">
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="mr-1 inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <Mail className="size-4" aria-hidden />
              {contact.email}
            </a>
          )}
          {socials.map(({ id, href, label, icon: Icon }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <Icon className="size-[18px]" aria-hidden />
            </a>
          ))}
        </nav>
      )}
    </footer>
  );
}
