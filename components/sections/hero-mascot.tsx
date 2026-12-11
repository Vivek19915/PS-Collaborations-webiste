"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const MAX_TILT_DEG = 12;
const MAX_SHIFT_PX = 22;
const SPRING = { stiffness: 120, damping: 16, mass: 0.6 };

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

export function HeroMascot() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, SPRING);
  const y = useSpring(py, SPRING);

  const rotateY = useTransform(x, (v) => v * MAX_TILT_DEG);
  const rotateX = useTransform(y, (v) => -v * MAX_TILT_DEG);
  const translateX = useTransform(x, (v) => v * MAX_SHIFT_PX);
  const translateY = useTransform(y, (v) => v * MAX_SHIFT_PX * 0.6);
  const shadowX = useTransform(x, (v) => -v * MAX_SHIFT_PX);

  React.useEffect(() => {
    if (reduceMotion) {
      px.set(0);
      py.set(0);
      return;
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      px.set(clamp((event.clientX - centerX) / (window.innerWidth / 2)));
      py.set(clamp((event.clientY - centerY) / (window.innerHeight / 2)));
    };

    const reset = () => {
      px.set(0);
      py.set(0);
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", handleMove, { passive: true });
    root.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, [reduceMotion, px, py]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[180px] sm:max-w-xs lg:max-w-sm"
      style={{ perspective: 900 }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-x-8 bottom-3 h-10 rounded-full bg-black/30 blur-2xl"
        style={{ x: shadowX }}
      />
      <motion.div
        className="relative will-change-transform"
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: "preserve-3d",
        }}
      >
        <Image
          src="/images/brand/mascot.png"
          alt="PS Collaborations mascot"
          width={710}
          height={1192}
          preload
          draggable={false}
          className="relative h-auto w-full drop-shadow-[0_30px_30px_rgba(10,10,10,0.35)]"
        />
      </motion.div>
    </div>
  );
}
