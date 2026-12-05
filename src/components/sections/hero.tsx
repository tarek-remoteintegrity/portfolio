import { MapPin, Nfc } from "lucide-react";
import Image from "next/image";

import { TiltCard } from "@/components/ui/tilt-card";
import { personalInfo } from "@/config/personal-info";

const { name, role, intro, location, photo, site } = personalInfo;

/** Concentric "tap" rings behind the card, with a slow NFC-style pulse. */
function NfcRings() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,black_45%,transparent)] lg:w-[185%]"
    >
      {[0, 12, 22, 31].map((inset) => (
        <span
          key={inset}
          className="absolute rounded-full border border-white/[0.06]"
          style={{ inset: `${inset}%` }}
        />
      ))}
      <span className="animate-nfc-pulse absolute inset-0 rounded-full border border-brand/60" />
      <span className="animate-nfc-pulse absolute inset-0 rounded-full border border-brand/60 [animation-delay:2.1s]" />
    </div>
  );
}

function IdCard() {
  const [domainName, ...domainRest] = site.domain.split(".");

  return (
    <TiltCard className="rounded-[1.75rem] border border-border-strong bg-surface p-2 shadow-[0_40px_80px_-24px_rgb(0_0_0/0.85)] inset-shadow-[0_1px_0_rgb(255_255_255/0.08)] lg:rounded-[2.25rem] lg:p-2.5">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2 lg:rounded-[1.75rem]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 224px, 160px"
          className="object-cover object-[50%_20%]"
        />

        <span className="absolute top-2.5 left-2.5 rounded-full bg-black/35 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md lg:top-4 lg:left-4 lg:px-3 lg:text-xs">
          {domainName}
          <span className="text-brand">.</span>
          {domainRest.join(".")}
        </span>

        <span className="absolute right-2.5 bottom-2.5 flex size-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md lg:right-4 lg:bottom-4 lg:size-11">
          <Nfc className="size-4 lg:size-5" aria-hidden />
        </span>
      </div>
    </TiltCard>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="grid items-center gap-9 pt-4 pb-12 sm:gap-12 sm:pt-10 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20 lg:pt-16 lg:pb-28"
    >
      {/* Photo as a physical-looking NFC card */}
      <div className="animate-enter relative isolate mx-auto w-40 sm:w-56 lg:order-last lg:w-full">
        <NfcRings />
        <IdCard />
      </div>

      {/* Identity */}
      <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <p className="animate-enter inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-2.5 text-xs font-medium text-muted-foreground [--i:1]">
          <span className="size-1.5 rounded-full bg-brand" aria-hidden />
          {role}
        </p>

        <h1 id="hero-name" className="animate-enter mt-6 [--i:2]">
          <span className="block text-2xl font-medium tracking-[-0.03em] text-muted-foreground sm:text-3xl lg:text-[2.75rem] lg:leading-tight">
            {name.given}
          </span>{" "}
          <span className="-mt-1 block text-[5.25rem] leading-[0.9] font-semibold tracking-[-0.065em] text-foreground sm:text-[7.5rem] lg:-ml-1.5 lg:text-[10.5rem] lg:leading-[0.85]">
            {name.family}
            <span className="text-brand" aria-hidden>
              .
            </span>
          </span>
        </h1>

        <p className="animate-enter mt-6 max-w-md text-[15px] leading-relaxed text-pretty text-muted-foreground sm:text-lg lg:mt-8 [--i:3]">
          {intro}
        </p>

        <p className="animate-enter mt-4 inline-flex items-center gap-1.5 text-sm text-subtle-foreground [--i:4]">
          <MapPin className="size-4" aria-hidden />
          {location.label}
        </p>
      </div>
    </section>
  );
}
