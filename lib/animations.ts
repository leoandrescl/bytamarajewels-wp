import { TargetAndTransition, Transition } from "framer-motion";

/**
 * Breathing Animation Configuration
 * Used for slow, subtle scaling of primary imagery (Hero, Editorial, Craftsmanship)
 * ensures a premium, "living" feel across the storefront.
 */
export const breathingAnimationConfig: { animate: TargetAndTransition; transition: Transition } = {
  animate: {
    scale: [1, 1.08], // Increased from 1.05 for visceral brand presence
  },
  transition: {
    duration: 10, // Slower than default but faster than 12s for rhythm
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "mirror",
  },
};

/**
 * Universal Smooth Zoom Hover
 * Used for interactive image containers to provide deep immersion on mouse enter.
 */
export const smoothZoomHover = {
  whileHover: { scale: 1.1 },
  transition: { duration: 0.4, ease: "easeOut" }
};
