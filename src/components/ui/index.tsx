"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Section Container ───────────────────────────────────────
interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  borderTop?: boolean;
}

export function Section({ id, className, children, borderTop = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full", className)}
    >
      {borderTop && (
        <div className="section-divider" aria-hidden="true" />
      )}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-20 md:py-28">
        {children}
      </div>
    </section>
  );
}

// ─── Section Heading ─────────────────────────────────────────
interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        "mb-12 md:mb-14",
        align === "center" ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      <p className="section-label font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-2.5">
        {label}
      </p>
      <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-heading)]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed",
            align === "center" ? "max-w-xl mx-auto" : "max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

// ─── FadeIn Wrapper ──────────────────────────────────────────
interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function FadeIn({
  children,
  delay = 0,
  className,
  direction = "up",
}: FadeInProps) {
  const dirMap = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { y: 0, x: 20 },
    right: { y: 0, x: -20 },
    none: { y: 0, x: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...dirMap[direction] }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Card Wrapper ────────────────────────────────────────────
interface CardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 backdrop-blur-sm transition-colors duration-200 hover:border-[var(--border-accent)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
