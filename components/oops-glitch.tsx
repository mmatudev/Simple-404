"use client";

import styles from "./oops-glitch.module.css";

type OopsGlitchProps = {
  text?: string;
  className?: string;
};

export function OopsGlitch({ text = "Oops!", className = "" }: OopsGlitchProps) {
  return (
    <h1
      className={`${styles.glitchOops} ${className}`.trim()}
      data-text={text}
      aria-label={text}
    >
      {text}
    </h1>
  );
}
