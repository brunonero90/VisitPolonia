/** Cinematic easing curves — buttery smooth, no abrupt motion */
export const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;
export const EASE_SOFT = [0.25, 0.46, 0.45, 0.94] as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_CINEMATIC },
  },
};

export const wordRevealVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE_CINEMATIC },
  },
};

export const imageZoomVariants = {
  hidden: { scale: 1.05 },
  visible: {
    scale: 1.12,
    transition: { duration: 12, ease: "linear" },
  },
};
