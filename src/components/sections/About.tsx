"use client";

import { MapPin, GraduationCap, Code2, Rocket, ArrowUpRight } from "lucide-react";
import { personal, social } from "@/data/config";
import { Section, SectionHeading, FadeIn } from "@/components/ui";
import { SpotlightCard } from "@/components/SpotlightCard";

const highlights = [
  {
    icon: GraduationCap,
    label: "Education",
    title: personal.education,
    subtitle: personal.degree,
  },
  {
    icon: MapPin,
    label: "Location",
    title: personal.location,
    subtitle: "West Bengal, India",
  },
  {
    icon: Code2,
    label: "Focus",
    title: "Full-Stack Development",
    subtitle: "Web Apps & Backend APIs",
  },
  {
    icon: Rocket,
    label: "Status",
    title: "Open to Internships",
    subtitle: "Summer & Fall Opportunities",
  },
];

export function About() {
  return (
    <Section id="about" borderTop>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
        {/* Left Column: Narrative */}
        <div>
          <SectionHeading
            label="01 — About"
            title="A bit about me"
          />

          <FadeIn>
            <div className="space-y-4 text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
              <p>
                {personal.bio}
              </p>
              <p className="text-[var(--text-secondary)]">
                I prioritize clean architecture, maintainability, and building responsive, accessible interfaces connected to robust backend services. Always eager to learn, contribute to open source, and build alongside great engineering teams.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {social.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[var(--text-heading)] transition-all cursor-pointer"
                >
                  <span>GitHub Profile</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[var(--text-heading)] transition-all cursor-pointer"
                >
                  <span>LinkedIn Connect</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </FadeIn>
        </div>

        {/* Right Column: 4 Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {highlights.map(({ icon: Icon, label, title, subtitle }, index) => (
            <SpotlightCard key={label} delay={index * 0.08} className="p-5 sm:p-6">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-dim)] border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent)] mb-3.5">
                    <Icon size={18} />
                  </div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    {label}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[var(--text-heading)] leading-snug">
                    {title}
                  </p>
                </div>
                {subtitle && (
                  <p className="text-xs text-[var(--text-muted)] mt-3 pt-2.5 border-t border-[var(--border)]">
                    {subtitle}
                  </p>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
