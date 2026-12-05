import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs tracking-[0.18em] text-subtle-foreground uppercase">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mt-2 text-muted-foreground">Everything you need is on the main card.</p>
      <Link href="/" className={buttonVariants({ size: "xl", className: "mt-8" })}>
        Back to tarek.bd
      </Link>
    </main>
  );
}
