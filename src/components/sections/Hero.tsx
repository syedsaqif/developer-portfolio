"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowRight, ArrowDown, Terminal } from "lucide-react";
import { personal, social } from "@/data/config";
import { HeroSceneLoader } from "@/components/three/HeroSceneLoader";
import { MagneticButton } from "@/components/MagneticButton";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

// Character-by-character animation for the name
function AnimatedName({ name }: { name: string }) {
  return (
    <span className="text-shimmer inline-block">
      {name.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, rotateX: -40 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.4 + i * 0.04,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="inline-block"
          style={{ transformOrigin: "bottom" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(null, "", id);
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center pt-32 sm:pt-40 md:pt-44 pb-16 sm:pb-24 overflow-hidden min-h-[90vh]"
    >
      {/* Layered Background */}
      <div className="pointer-events-none absolute inset-0">
        <HeroSceneLoader />
        <div className="bg-grid-pattern opacity-40" />
        <div className="hero-glow-bg" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading & CTAs */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            {/* Status Badge */}
            <motion.div variants={item} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-dim)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-text)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping motion-reduce:hidden absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
                </span>
                Open to internship opportunities
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={item}
              className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6 text-[var(--text-heading)]"
            >
              Hi, I&apos;m{" "}
              <AnimatedName name={personal.name} />
            </motion.h1>

            {/* Tagline / Subtitle */}
            <motion.p
              variants={item}
              className="text-lg sm:text-xl text-[var(--text-primary)] leading-relaxed max-w-xl mb-8"
            >
              {personal.tagline}{" "}
              <span className="text-[var(--text-secondary)] block sm:inline mt-1 sm:mt-0">
                2nd-year BTech IT student at {personal.education}. Building full-stack web applications with modern frontend and backend technologies.
              </span>
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <MagneticButton
                as="a"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#projects");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/20 hover:bg-[var(--accent-hover)] hover:shadow-[var(--accent)]/40 transition-all active:scale-95"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact");
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-heading)] transition-all active:scale-95"
              >
                Get In Touch
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={item}
              className="flex items-center gap-3"
            >
              {social.github && (
                <MagneticButton
                  as="a"
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] hover:bg-[var(--accent-dim)] transition-all"
                  strength={0.4}
                >
                  <Github size={18} />
                </MagneticButton>
              )}
              {social.linkedin && (
                <MagneticButton
                  as="a"
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] hover:bg-[var(--accent-dim)] transition-all"
                  strength={0.4}
                >
                  <Linkedin size={18} />
                </MagneticButton>
              )}
              {social.instagram && (
                <MagneticButton
                  as="a"
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                  className="flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] hover:bg-[var(--accent-dim)] transition-all"
                  strength={0.4}
                >
                  <Instagram size={18} />
                </MagneticButton>
              )}

              <div className="h-5 w-px bg-[var(--border)] mx-1" />
              <span className="font-mono text-xs text-[var(--text-muted)] tracking-wider">
                github.com/syedsaqif
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Abstract Developer Card (Desktop Balance) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:block relative"
          >
            {/* Subtle glow behind card */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[var(--accent)]/15 to-[var(--accent)]/5 blur-2xl opacity-60" />

            <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]/90 p-6 backdrop-blur-xl shadow-2xl shadow-black/40">
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/30 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/50 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] inline-block" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] bg-[var(--bg-secondary)] px-2.5 py-1 rounded-md border border-[var(--border)]">
                  <Terminal size={12} className="text-[var(--accent)]" />
                  <span>developer.config.ts</span>
                </div>
              </div>

              {/* Code Snippet Motif */}
              <div className="font-mono text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed space-y-1">
                <p>
                  <span className="text-[var(--accent)]">const</span>{" "}
                  <span className="text-[var(--text-heading)] font-semibold">developer</span> = &#123;
                </p>
                <p className="pl-4">
                  <span className="text-[var(--text-muted)]">name:</span>{" "}
                  <span className="text-[var(--text-secondary)]">&quot;Syed Saqif&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[var(--text-muted)]">role:</span>{" "}
                  <span className="text-[var(--text-secondary)]">&quot;Full-Stack Developer&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[var(--text-muted)]">college:</span>{" "}
                  <span className="text-[var(--text-secondary)]">&quot;HIT Kolkata&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[var(--text-muted)]">coreStack:</span> [
                </p>
                <p className="pl-8 text-[var(--accent-text)]">
                  &quot;Next.js&quot;, &quot;React&quot;, &quot;TypeScript&quot;, &quot;FastAPI&quot;, &quot;Python&quot;
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-[var(--text-muted)]">openToOpportunities:</span>{" "}
                  <span className="text-[var(--accent)] font-semibold">true</span>,
                </p>
                <p>&#125;;</p>
              </div>

              {/* Status Footer inside card */}
              <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                  <span className="font-mono text-[var(--text-secondary)] text-[11px]">System Ready</span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">2nd Year BTech</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-14 flex justify-center"
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#about");
          }}
          className="flex flex-col items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer group"
          aria-label="Scroll to about section"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest group-hover:text-[var(--accent)] transition-colors">
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="motion-reduce:animate-none"
          >
            <ArrowDown size={14} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
