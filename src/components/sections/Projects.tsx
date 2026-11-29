"use client";

import { Github, ExternalLink, ArrowUpRight, Sprout, TrendingUp, Cpu, Wallet, Inbox, FileCheck2 } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { projects } from "@/data/config";
import { Section, SectionHeading, FadeIn } from "@/components/ui";
import { SpotlightCard } from "@/components/SpotlightCard";
import { MagneticButton } from "@/components/MagneticButton";

const featureIcons = { wallet: Wallet, inbox: Inbox, audit: FileCheck2, sprout: Sprout, trend: TrendingUp, cpu: Cpu };
const iconColors = ["text-[var(--accent)]", "text-[var(--text-primary)]", "text-[var(--accent-text)]"];

const panelReveal: Variants = {
  waiting: { y: 20 },
  visible: { y: 0, transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.08 } },
};

const rowReveal: Variants = {
  waiting: { y: 8, opacity: 0.65 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

function FeaturedProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <SpotlightCard className="overflow-hidden">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr] items-stretch">
        {/* Left Column: Details */}
        <div className="p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-dim)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-text)]">
                Featured Project
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[var(--success)] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)]" />
                Live on Render
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-heading)] mb-3">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed mb-6">
              {project.longDescription}
            </p>

            {/* Technologies */}
            <div className="mb-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-2.5">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-primary)] border border-[var(--border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[var(--border)]">
            {project.liveUrl && (
              <MagneticButton
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-[var(--accent)]/20 hover:bg-[var(--accent-hover)] hover:shadow-[var(--accent)]/40 transition-all active:scale-95"
              >
                <span>Live Application</span>
                <ArrowUpRight size={15} />
              </MagneticButton>
            )}
            {project.githubUrl && (
              <MagneticButton
                as="a"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[var(--text-heading)] transition-all active:scale-95"
              >
                <Github size={15} />
                <span>GitHub Repository</span>
              </MagneticButton>
            )}
          </div>
        </div>

        {/* Right Column: Visual App Preview Showcase */}
        <motion.div
          initial="waiting"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={panelReveal}
          className="motion-reduce:!transform-none relative border-t lg:border-t-0 lg:border-l border-[var(--border)] bg-[var(--bg-primary)]/70 p-6 sm:p-8 flex flex-col justify-between"
        >
          {/* Top Mock Window Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--bg-card)] px-3 py-1 rounded-md border border-[var(--border)] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{new URL(project.liveUrl).hostname}</span>
              <ExternalLink size={10} />
            </a>
          </div>

          {/* App Showcase Preview Visual */}
          <div className="my-6 space-y-3">
            {project.features.map((feature, index) => {
              const Icon = featureIcons[feature.icon];
              return (
                <motion.div
                  key={feature.title}
                  variants={rowReveal}
                  className="motion-reduce:!transform-none motion-reduce:!opacity-100 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)]"
                >
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[var(--text-heading)] mb-1">
                    <Icon size={16} className={iconColors[index]} aria-hidden="true" />
                    <span>{feature.title}</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Meta */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
            <span>{project.stackSummary}</span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline cursor-pointer"
            >
              <span>Open demo</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>
      </div>
    </SpotlightCard>
  );
}

export function Projects() {
  return (
    <Section id="projects" borderTop>
      <SectionHeading
        label="03 — Projects"
        title="Featured Work"
        description="Practical applications built with performance, usability, and clean engineering practices."
      />

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}
      </div>

      <FadeIn delay={0.15}>
        <div className="mt-10 flex justify-center">
          <MagneticButton
            as="a"
            href="https://github.com/syedsaqif"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[var(--text-heading)] transition-all"
          >
            <Github size={16} />
            <span>More projects on GitHub @syedsaqif</span>
            <ArrowUpRight size={14} />
          </MagneticButton>
        </div>
      </FadeIn>
    </Section>
  );
}
