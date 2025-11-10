import type { Variants } from "framer-motion";

/**
 * Fade in animation
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Fade in with upward movement
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Fade in with downward movement
 */
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Scale in animation
 */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Stagger container for child animations
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/**
 * Stagger item animation
 */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Door opening animation (left panel)
 */
export const doorLeft: Variants = {
  closed: {
    rotateY: 0,
    opacity: 1,
  },
  open: {
    rotateY: -105,
    opacity: 0,
    transition: {
      duration: 1.6,
      ease: [0.77, 0, 0.175, 1],
      opacity: {
        delay: 1.2,
        duration: 0.4,
      },
    },
  },
};

/**
 * Door opening animation (right panel)
 */
export const doorRight: Variants = {
  closed: {
    rotateY: 0,
    opacity: 1,
  },
  open: {
    rotateY: 105,
    opacity: 0,
    transition: {
      duration: 1.6,
      ease: [0.77, 0, 0.175, 1],
      opacity: {
        delay: 1.2,
        duration: 0.4,
      },
    },
  },
};

/**
 * Hover lift animation
 */
export const hoverLift: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 2px 16px rgba(61, 47, 40, 0.08)",
  },
  hover: {
    y: -8,
    scale: 1.02,
    boxShadow: "0 8px 40px rgba(61, 47, 40, 0.16)",
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Parallax scrolling effect settings
 */
export const parallaxConfig = {
  initial: { y: 0 },
  // Use with useScroll and useTransform
  // Example: y: useTransform(scrollY, [0, 500], [0, 150])
};
