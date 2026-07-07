"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { REDUCED_MOTION_POLICY } from "@/lib/motion-policy";

interface MotionPreferencesProviderProps {
  children: ReactNode;
}

export function MotionPreferencesProvider({
  children,
}: MotionPreferencesProviderProps) {
  return (
    <MotionConfig reducedMotion={REDUCED_MOTION_POLICY}>
      {children}
    </MotionConfig>
  );
}
