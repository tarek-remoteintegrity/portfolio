import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Providers } from "@/components/layout/providers";
import { Toaster } from "@/components/ui/sonner";
import { personalInfo } from "@/config/personal-info";
import { siteDescription, siteTitle } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { name, site } = personalInfo;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: siteTitle,
    template: `%s | ${name.display}`,
  },
  description: siteDescription,
  applicationName: name.display,
  authors: [{ name: name.full, url: site.url }],
  creator: name.full,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.domain,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    firstName: name.given,
    lastName: name.family,
    username: name.display,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  // Stop iOS from auto-linking/recolouring numbers and emails in the copy.
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  appleWebApp: {
    title: name.display,
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-dvh overflow-x-clip">
        <Providers>{children}</Providers>
        <Toaster position="bottom-center" offset={24} mobileOffset={20} />
      </body>
    </html>
  );
}
