import { describe, expect, it } from "vitest";
import {
  getHeroImageMotion,
  getHeroScrollPromptMotion,
  REDUCED_MOTION_POLICY,
} from "@/lib/motion-policy";

describe("motion policy", () => {
  it("uses the browser reduced-motion preference globally", () => {
    expect(REDUCED_MOTION_POLICY).toBe("user");
  });

  it("stops hero image zoom loops for reduced-motion visitors", () => {
    expect(getHeroImageMotion(true)).toEqual({
      initial: false,
      animate: { opacity: 1, scale: 1 },
      exit: undefined,
      transition: { duration: 0 },
    });
  });

  it("keeps the premium hero image motion for standard visitors", () => {
    const motion = getHeroImageMotion(false);

    expect(motion.animate).toEqual({ opacity: 1, scale: 1.12 });
    expect(motion.transition.scale.repeat).toBe(Infinity);
  });

  it("removes the scroll prompt bounce when motion is reduced", () => {
    expect(getHeroScrollPromptMotion(true)).toEqual({
      animate: { y: 0 },
      transition: { duration: 0 },
    });
  });
});
