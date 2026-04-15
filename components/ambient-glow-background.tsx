"use client";

import { useTheme } from "next-themes";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

type BlobConfig = {
  className: string;
  position: CSSProperties;
  gradient: string;
  opacity: number;
  parallaxX: number;
  parallaxY: number;
  breatheDuration: string;
};

const BLOBS: BlobConfig[] = [
  {
    className:
      "h-[min(85vw,520px)] w-[min(85vw,520px)] -translate-x-1/4 -translate-y-1/4",
    position: { left: "8%", top: "22%" },
    gradient:
      "radial-gradient(circle at 40% 40%, oklch(0.45 0.22 350 / 48%) 0%, oklch(0.35 0.18 320 / 20%) 45%, transparent 72%)",
    opacity: 0.42,
    parallaxX: 4.2,
    parallaxY: 3.2,
    breatheDuration: "14s",
  },
  {
    className:
      "h-[min(110vw,720px)] w-[min(95vw,640px)] -translate-x-1/2",
    position: { left: "42%", top: "48%" },
    gradient:
      "radial-gradient(ellipse at 50% 45%, oklch(0.42 0.2 290 / 40%) 0%, oklch(0.32 0.14 270 / 16%) 50%, transparent 70%)",
    opacity: 0.38,
    parallaxX: -2.8,
    parallaxY: -3.6,
    breatheDuration: "18s",
  },
  {
    className: "h-[min(70vw,440px)] w-[min(70vw,440px)] translate-x-1/4",
    position: { right: "6%", top: "28%" },
    gradient:
      "radial-gradient(circle at 55% 50%, oklch(0.5 0.14 240 / 36%) 0%, oklch(0.4 0.1 220 / 15%) 48%, transparent 72%)",
    opacity: 0.36,
    parallaxX: 3.6,
    parallaxY: 2.4,
    breatheDuration: "16s",
  },
  {
    className:
      "h-[min(90vw,560px)] w-[min(90vw,560px)] -translate-x-1/2 translate-y-1/3",
    position: { left: "55%", bottom: "-8%" },
    gradient:
      "radial-gradient(ellipse at 50% 30%, oklch(0.38 0.16 300 / 32%) 0%, oklch(0.3 0.08 260 / 12%) 55%, transparent 75%)",
    opacity: 0.34,
    parallaxX: -2.2,
    parallaxY: 3.8,
    breatheDuration: "20s",
  },
  {
    className: "h-[min(60vw,380px)] w-[min(60vw,380px)]",
    position: { left: "48%", top: "12%" },
    gradient:
      "radial-gradient(circle at 50% 50%, oklch(0.45 0.12 200 / 26%) 0%, transparent 65%)",
    opacity: 0.28,
    parallaxX: 2.6,
    parallaxY: -2.1,
    breatheDuration: "22s",
  },
];

export function AmbientGlowBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({
    tx: 0,
    ty: 0,
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!mounted || resolvedTheme !== "dark") return;

    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      state.current.tx = (e.clientX / w - 0.5) * 2;
      state.current.ty = (e.clientY / h - 0.5) * 2;
    };

    /** ばね＋ダンパ（秒ベース）で、出だしは柔らかく止まりは静かに収束。 */
    const spring = 26;
    const damper = 15.2;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.048);
      last = now;

      const s = state.current;
      s.vx += ((s.tx - s.px) * spring - s.vx * damper) * dt;
      s.vy += ((s.ty - s.py) * spring - s.vy * damper) * dt;
      s.px += s.vx * dt;
      s.py += s.vy * dt;

      layersRef.current.forEach((el, i) => {
        if (!el) return;
        const b = BLOBS[i];
        if (!b) return;
        const dx = s.px * b.parallaxX;
        const dy = s.py * b.parallaxY;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [mounted, resolvedTheme]);

  if (!mounted || resolvedTheme !== "dark") {
    return null;
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      {BLOBS.map((blob, i) => (
        <div
          key={i}
          className={`ambient-glow-blob absolute rounded-full ${blob.className}`}
          style={{
            ...blob.position,
            animationDuration: blob.breatheDuration,
          }}
        >
          <div
            ref={(el) => {
              layersRef.current[i] = el;
            }}
            className="h-full w-full rounded-full blur-[118px] saturate-[1.08] will-change-transform"
            style={{
              background: blob.gradient,
              opacity: blob.opacity,
            }}
          />
        </div>
      ))}
    </div>
  );
}
