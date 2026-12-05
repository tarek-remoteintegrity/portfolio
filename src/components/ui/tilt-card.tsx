"use client";

import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";

const spring = { stiffness: 170, damping: 20, mass: 0.6 };

/**
 * A card that tilts toward the cursor like a physical card catching the
 * light. Mouse only (touch scrolls normally) and disabled for
 * `prefers-reduced-motion`.
 */
export function TiltCard({
  children,
  className,
  wrapperClassName,
}: {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
}) {
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const x = useSpring(pointerX, spring);
  const y = useSpring(pointerY, spring);

  const rotateY = useTransform(x, [0, 1], [-10, 10]);
  const rotateX = useTransform(y, [0, 1], [8, -8]);

  const glareX = useTransform(x, (v) => `${v * 100}%`);
  const glareY = useTransform(y, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(farthest-corner circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.18), transparent 50%)`;
  const glareOpacity = useSpring(0, spring);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
    glareOpacity.set(1);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    glareOpacity.set(0);
  }

  return (
    <div className={cn("[perspective:1100px]", wrapperClassName)}>
      <m.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative will-change-transform", className)}
      >
        {children}
        <m.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay"
          style={{ backgroundImage: glare, opacity: glareOpacity }}
        />
      </m.div>
    </div>
  );
}
