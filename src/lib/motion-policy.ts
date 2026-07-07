export const REDUCED_MOTION_POLICY = "user" as const;

export function getHeroImageMotion(shouldReduceMotion: boolean) {
  if (shouldReduceMotion) {
    return {
      initial: false as const,
      animate: { opacity: 1, scale: 1 },
      exit: undefined,
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, scale: 1.05 },
    animate: { opacity: 1, scale: 1.12 },
    exit: { opacity: 0 },
    transition: {
      opacity: { duration: 1 },
      scale: {
        duration: 24,
        ease: "linear",
        repeat: Infinity,
        repeatType: "reverse" as const,
      },
    },
  };
}

export function getHeroScrollPromptMotion(shouldReduceMotion: boolean) {
  if (shouldReduceMotion) {
    return {
      animate: { y: 0 },
      transition: { duration: 0 },
    };
  }

  return {
    animate: { y: [0, 8, 0] },
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
  };
}
