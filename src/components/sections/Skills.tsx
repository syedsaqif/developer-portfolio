"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code, Layout, Server, Database, Wrench, ChevronLeft, ChevronRight } from "lucide-react";
import { skills } from "@/data/config";
import { Section, SectionHeading } from "@/components/ui";
import { SpotlightCard } from "@/components/SpotlightCard";

const categoryIcons: Record<string, React.ElementType> = {
  Languages: Code,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  "Tools & Platforms": Wrench,
};

export function Skills() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Horizontal scroll tied to vertical scroll on desktop
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "-15%"]);

  const updateScrollButtons = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    updateScrollButtons();
    return () => el.removeEventListener("scroll", updateScrollButtons);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const amount = 320;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <Section id="skills" borderTop>
      <div ref={sectionRef} className="relative">
        <div className="flex items-end justify-between mb-12 md:mb-14">
          <SectionHeading
            label="02 — Skills"
            title="My Tech Stack"
            description="A practical set of technologies, languages, and tools I use to build scalable web applications."
            className="!mb-0"
          />

          {/* Scroll arrows (visible on larger screens) */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Scroll skills left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Scroll skills right"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <motion.div style={{ x }} className="motion-reduce:!transform-none">
          <div
            ref={scrollContainerRef}
            className="horizontal-scroll-container flex gap-5 pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 snap-x snap-mandatory"
          >
            {skills.map((category, index) => {
              const Icon = categoryIcons[category.category] || Code;
              return (
                <SpotlightCard
                  key={category.category}
                  delay={index * 0.08}
                  className="min-w-[280px] sm:min-w-[300px] flex-shrink-0 snap-start p-6"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-9 h-9 rounded-xl bg-[var(--accent-dim)] border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent)]">
                          <Icon size={18} />
                        </div>
                        <h3 className="text-base font-bold text-[var(--text-heading)] tracking-tight">
                          {category.category}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.items.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--border-accent)] hover:text-[var(--text-heading)] transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-3.5 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span>{category.items.length} tools &amp; frameworks</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll hint for mobile */}
        <div className="sm:hidden flex justify-center mt-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
            ← swipe to explore →
          </span>
        </div>
      </div>
    </Section>
  );
}
