"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "a";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent) => void;
  delay?: number;
}

export function SpotlightCard({
  children,
  className,
  as = "div",
  delay = 0,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouse = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  }, []);

  const handleLeave = useCallback(() => {
    setSpotlight((s) => ({ ...s, opacity: 0 }));
  }, []);

  const baseClass = cn(
    "relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] backdrop-blur-sm transition-colors duration-300 hover:border-[var(--border-accent)] hover:bg-[var(--bg-card-hover)]",
    className
  );

  const spotlightOverlay = (
    <div
      className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500"
      style={{
        opacity: spotlight.opacity,
        background: `radial-gradient(400px circle at ${spotlight.x}px ${spotlight.y}px, var(--accent-glow), transparent 60%)`,
      }}
    />
  );

  const motionProps = {
    initial: { opacity: 0, y: 20 } as const,
    whileInView: { opacity: 1, y: 0 } as const,
    viewport: { once: true, amount: 0.05 } as const,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
    whileHover: { y: -4 } as const,
  };

  if (as === "a") {
    return (
      <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} className="relative">
        <motion.a
          className={baseClass}
          style={{ display: "block" }}
          {...motionProps}
          {...props}
        >
          {spotlightOverlay}
          <div className="relative z-10">{children}</div>
        </motion.a>
      </div>
    );
  }

  return (
    <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} className="relative">
      <motion.div
        className={baseClass}
        {...motionProps}
        {...props}
      >
        {spotlightOverlay}
        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  );
}
