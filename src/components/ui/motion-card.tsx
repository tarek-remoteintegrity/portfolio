"use client";

import { m, type HTMLMotionProps } from "motion/react";

const spring = { type: "spring", stiffness: 420, damping: 32, mass: 0.6 } as const;

/** Card wrapper with a gentle lift on hover and press feedback on tap. */
export function MotionCard(props: HTMLMotionProps<"div">) {
  return <m.div whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }} transition={spring} {...props} />;
}

/** Same interaction for cards that are themselves a single link. */
export function MotionLink(props: HTMLMotionProps<"a">) {
  return <m.a whileHover={{ y: -2 }} whileTap={{ scale: 0.99 }} transition={spring} {...props} />;
}
