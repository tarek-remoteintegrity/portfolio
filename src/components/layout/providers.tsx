"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";

/**
 * LazyMotion + `m` components keep the animation runtime small, and
 * `reducedMotion="user"` honours the OS "reduce motion" setting everywhere.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
