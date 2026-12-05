/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TAREK.BD — single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every piece of personal information on the site (hero, contact links,
 *  footer, vCard, QR code, SEO metadata, JSON-LD, OG image) is read from here.
 *
 *  Placeholders
 *  ────────────
 *  Any contact or social value left as `null` is treated as "not provided":
 *    • in `npm run dev` it is shown as a dashed "Not set" card so you can see
 *      what is missing;
 *    • in production builds it is never rendered, never added to the vCard
 *      and never added to structured data.
 *  Use `false` for details you deliberately keep private (e.g. phone) — those
 *  are hidden everywhere, including the dev preview.
 *  Never put a fake URL here — leave it `null` until you have the real one.
 */

export type SocialPlatform =
  | "linkedin"
  | "github"
  | "facebook"
  | "instagram"
  | "x"
  | "youtube"
  | "telegram"
  | "website";

export type SocialProfile = {
  platform: SocialPlatform;
  /** Full profile URL, e.g. "https://www.linkedin.com/in/your-handle". */
  url: string | null;
  /** Optional label override (defaults to the platform name). */
  label?: string;
  /** Optional display text under the label (defaults to a cleaned-up URL). */
  handle?: string;
};

export type ContactValue = string | null | false;

export type PersonalInfo = {
  name: {
    full: string;
    display: string;
    /** vCard "given name" field. */
    given: string;
    /** vCard "family name" field. */
    family: string;
  };
  role: string;
  /** One-line intro shown in the hero. Keep it short. */
  intro: string;
  /** Used for the vCard note and meta descriptions. */
  tagline: string;
  location: {
    label: string;
    /** ISO 3166-1 alpha-2 */
    countryCode: string;
    /** IANA time zone, used for the "local time" indicator. */
    timeZone: string;
  };
  site: {
    url: string;
    domain: string;
  };
  portfolio: {
    url: string;
    label: string;
  };
  photo: {
    /** Path inside /public. Replace with your real portrait (4:5 works best). */
    src: string;
    alt: string;
    /** Set to `false` once `src` points at your real photo. */
    isPlaceholder: boolean;
  };
  /**
   * `string` = shown · `null` = not provided yet (dev placeholder) ·
   * `false` = intentionally private (never shown, never in the vCard).
   */
  contact: {
    /** Professional email address. */
    email: ContactValue;
    /** International format, e.g. "+880 1XXX-XXXXXX". */
    phone: ContactValue;
    /**
     * WhatsApp username ("@handle" → wa.me/handle, no phone number exposed)
     * or an international phone number (→ wa.me/<digits>).
     */
    whatsapp: ContactValue;
  };
  /** Rendered in this order. Add or remove entries freely. */
  social: SocialProfile[];
};

export const personalInfo: PersonalInfo = {
  name: {
    full: "Abdullah Al Momin Tarek",
    display: "Tarek",
    given: "Abdullah Al Momin",
    family: "Tarek",
  },
  role: "Software Engineer",
  intro:
    "Hi, I'm Tarek. I'm a Software Engineer currently working with a USA-based company.",
  tagline: "Software Engineer currently working with a USA-based company.",
  location: {
    label: "Bangladesh",
    countryCode: "BD",
    timeZone: "Asia/Dhaka",
  },
  site: {
    url: "https://tarek.bd",
    domain: "tarek.bd",
  },
  portfolio: {
    url: "https://portfolio.tarek.bd",
    label: "portfolio.tarek.bd",
  },
  photo: {
    src: "/images/profile.png",
    alt: "Portrait of Abdullah Al Momin Tarek",
    isPlaceholder: false,
  },

  contact: {
    email: "hello@tarek.bd",
    phone: "+880 1794-736791",
    whatsapp: "@shikder.tarek",
  },
  social: [
    { platform: "linkedin", url: "https://www.linkedin.com/in/abdullah-al-momin-tarek/" },
    { platform: "github", url: "https://github.com/abdullah-al-momin-tarek" },
    { platform: "facebook", url: "https://www.facebook.com/shikder.tarek.20" },
    { platform: "instagram", url: "https://www.instagram.com/shikder.tarek/" },
  ],
};
