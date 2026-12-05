import type { LucideIcon } from "lucide-react";
import { Globe, Mail, MessageCircle, Phone, Send } from "lucide-react";

import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ui/brand-icons";
import {
  personalInfo,
  type PersonalInfo,
  type SocialPlatform,
} from "@/config/personal-info";

export type ContactLink = {
  id: string;
  label: string;
  /** Secondary text shown under the label. */
  value: string;
  /** `null` means the value hasn't been provided yet (placeholder). */
  href: string | null;
  icon: LucideIcon;
  external: boolean;
  /** When set, a "copy" action is offered next to the link. */
  copyValue?: string;
  /** Name used in the copy button / toast (defaults to `label`). */
  copyLabel?: string;
};

export const PLATFORMS: Record<SocialPlatform, { label: string; icon: LucideIcon }> = {
  linkedin: { label: "LinkedIn", icon: LinkedinIcon },
  github: { label: "GitHub", icon: GithubIcon },
  facebook: { label: "Facebook", icon: FacebookIcon },
  instagram: { label: "Instagram", icon: InstagramIcon },
  x: { label: "X", icon: XIcon },
  youtube: { label: "YouTube", icon: YoutubeIcon },
  telegram: { label: "Telegram", icon: Send },
  website: { label: "Website", icon: Globe },
};

/**
 * Placeholders are visible while developing so missing details are obvious,
 * and are never rendered in a production build.
 */
export const showPlaceholders = process.env.NODE_ENV === "development";

const NOT_SET = "Not set — add in personal-info.ts";

/** "+880 1712-345678" → "+8801712345678" */
export function toTel(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

export type WhatsAppTarget =
  | { kind: "username"; username: string; href: string; display: string }
  | { kind: "phone"; tel: string; href: string; display: string };

/**
 * "@handle" → wa.me/handle (WhatsApp's documented username link, no phone
 * number exposed); anything else is treated as a phone number → wa.me/<digits>.
 */
export function resolveWhatsApp(value: string): WhatsAppTarget {
  const trimmed = value.trim();
  if (trimmed.startsWith("@")) {
    const username = trimmed.slice(1);
    return {
      kind: "username",
      username,
      href: `https://wa.me/${encodeURIComponent(username)}`,
      display: `@${username}`,
    };
  }
  const digits = trimmed.replace(/\D/g, "").replace(/^00/, "");
  return { kind: "phone", tel: toTel(trimmed), href: `https://wa.me/${digits}`, display: "Send a message" };
}

/** "https://www.linkedin.com/in/someone/" → "linkedin.com/in/someone" */
export function prettifyUrl(url: string): string {
  return url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");
}

function directLinks(info: PersonalInfo): ContactLink[] {
  const { email, phone, whatsapp } = info.contact;
  const wa = whatsapp ? resolveWhatsApp(whatsapp) : null;

  const links: (ContactLink | false)[] = [
    email !== false && {
      id: "email",
      label: "Email",
      value: email ?? NOT_SET,
      href: email ? `mailto:${email}` : null,
      icon: Mail,
      external: false,
      copyValue: email ?? undefined,
    },
    phone !== false && {
      id: "phone",
      label: "Phone",
      value: phone ?? NOT_SET,
      href: phone ? `tel:${toTel(phone)}` : null,
      icon: Phone,
      external: false,
      copyValue: phone ? toTel(phone) : undefined,
    },
    whatsapp !== false && {
      id: "whatsapp",
      label: "WhatsApp",
      value: wa?.display ?? NOT_SET,
      href: wa?.href ?? null,
      icon: MessageCircle,
      external: true,
      // A username can also be typed into WhatsApp's "New chat" search —
      // useful while username links are still rolling out.
      ...(wa?.kind === "username"
        ? { copyValue: wa.display, copyLabel: "WhatsApp username" }
        : {}),
    },
  ];

  return links.filter((link): link is ContactLink => link !== false);
}

/**
 * "https://github.com/someone" → "@someone". Falls back to the cleaned-up URL
 * when there is no obvious handle (e.g. facebook.com/profile.php?id=…).
 */
export function deriveHandle(url: string, platform: SocialPlatform): string {
  if (platform === "website") return prettifyUrl(url);
  try {
    const { pathname, search } = new URL(url);
    const last = pathname.split("/").filter(Boolean).pop();
    // Dots are normal in handles (e.g. "first.last"); skip only page files.
    const isPageFile = last ? /\.(php|html?|aspx?|jsp)$/i.test(last) : false;
    if (last && !search && !isPageFile) return `@${last.replace(/^@/, "")}`;
  } catch {
    // Not a valid absolute URL — show it as-is.
  }
  return prettifyUrl(url);
}

function socialLinks(info: PersonalInfo): ContactLink[] {
  return info.social.map((profile, index) => {
    const meta = PLATFORMS[profile.platform];
    return {
      id: `${profile.platform}-${index}`,
      label: profile.label ?? meta.label,
      value: profile.url
        ? (profile.handle ?? deriveHandle(profile.url, profile.platform))
        : NOT_SET,
      href: profile.url,
      icon: meta.icon,
      external: true,
    };
  });
}

export function getContactLinks(info: PersonalInfo = personalInfo) {
  const keep = (link: ContactLink) => showPlaceholders || link.href !== null;
  return {
    direct: directLinks(info).filter(keep),
    social: socialLinks(info).filter(keep),
  };
}

/** Only links that have real values — for the footer, vCard and JSON-LD. */
export function getConfiguredSocialLinks(info: PersonalInfo = personalInfo) {
  return socialLinks(info).filter(
    (link): link is ContactLink & { href: string } => link.href !== null,
  );
}

export function countMissingDetails(info: PersonalInfo = personalInfo): number {
  return [...directLinks(info), ...socialLinks(info)].filter((l) => l.href === null).length;
}
