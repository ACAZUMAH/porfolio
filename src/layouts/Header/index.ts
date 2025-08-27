import type { Variants } from "framer-motion";

export const scaleVariants: Variants = {
  hidden: {
    scale: 0,
    opacity: 0,
    transition: { duration: 0.5, ease: [0.42, 0, 0.58, 1] }, // use cubic-bezier array instead of string
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.42, 0, 0.58, 1] },
  },
};