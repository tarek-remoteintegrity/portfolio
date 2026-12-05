import { personalInfo } from "@/config/personal-info";
import { getConfiguredSocialLinks } from "@/lib/contact-links";

const { name, role, tagline, site, portfolio, location, contact, photo } = personalInfo;

export const siteTitle = `${name.full} | ${role}`;

export const siteDescription = `${name.full} (${name.display}) — ${tagline} Contact details, social profiles and portfolio.`;

/** schema.org Person, rendered as JSON-LD on the homepage. */
export function buildPersonJsonLd() {
  const sameAs = [portfolio.url, ...getConfiguredSocialLinks().map((l) => l.href)];

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: name.full,
    alternateName: name.display,
    givenName: name.given,
    familyName: name.family,
    jobTitle: role,
    description: tagline,
    url: site.url,
    ...(photo.isPlaceholder ? {} : { image: new URL(photo.src, site.url).toString() }),
    ...(contact.email ? { email: `mailto:${contact.email}` } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    address: {
      "@type": "PostalAddress",
      addressCountry: location.countryCode,
    },
    sameAs,
  };
}

/** Safe serialisation for an inline <script type="application/ld+json">. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
