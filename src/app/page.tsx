import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Connect } from "@/components/sections/connect";
import { Hero } from "@/components/sections/hero";
import { PortfolioLink } from "@/components/sections/portfolio-link";
import { buildPersonJsonLd, serializeJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildPersonJsonLd()) }}
      />

      <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 sm:px-8">
        <SiteHeader />

        <main className="flex-1">
          <Hero />
          <Connect />

          <section aria-label="Portfolio" className="animate-enter mt-12 sm:mt-16 [--i:8]">
            <PortfolioLink />
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
