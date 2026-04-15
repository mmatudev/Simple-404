"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type BlurFadeProps = {
  duration?: number;
  delay?: number;
  children: React.ReactNode;
  classname?: string;
  y?: number;
  initialBlur?: number;
  animateBlur?: number;
  hiddenBlur?: number;
};

export function BlurFade({
  duration = 1,
  delay = 0,
  children,
  classname,
  y: yOffset = 5,
  initialBlur = 16,
  animateBlur = 0,
  hiddenBlur,
}: BlurFadeProps) {
  const [isVisible, setIsVisible] = React.useState(delay <= 0);
  const reduceMotion = useReducedMotion() === true;
  const offBlur = hiddenBlur ?? initialBlur;

  const hidden = {
    opacity: 0,
    y: yOffset,
    filter: reduceMotion ? "none" : `blur(${offBlur}px)`,
  };
  const visible = {
    opacity: 1,
    y: 0,
    filter: reduceMotion ? "none" : `blur(${animateBlur}px)`,
  };

  const easeMain: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const blurDuration = Math.min(duration, Math.max(0.14, duration * 0.48));
  const transition = {
    opacity: { duration, ease: easeMain },
    y: { duration, ease: easeMain },
    filter: { duration: blurDuration, ease: [0.25, 0.1, 0.25, 1] as const },
  };

  React.useEffect(() => {
    if (delay <= 0) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);
    const timer = window.setTimeout(() => {
      setIsVisible(true);
    }, delay * 1000);

    return () => window.clearTimeout(timer);
  }, [delay]);

  return (
    <motion.div
      suppressHydrationWarning
      initial={hidden}
      animate={isVisible ? visible : hidden}
      transition={transition}
      className={cn(classname)}
    >
      {children}
    </motion.div>
  );
}

