"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Instagram, Copy, Check, ArrowUpRight } from "lucide-react";
import { personal, social } from "@/data/config";
import { Section, SectionHeading } from "@/components/ui";
import { SpotlightCard } from "@/components/SpotlightCard";

const contactChannels = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
    hint: "Preferred for direct communication",
    canCopy: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/syedsaqif",
    href: social.github,
    hint: "Repositories & open source code",
    canCopy: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/syedsaqifhossain",
    href: social.linkedin,
    hint: "Professional network & background",
    canCopy: false,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@i_msyedsaqif",
    href: social.instagram,
    hint: "Personal updates & creative pursuits",
    canCopy: false,
  },
].filter((c) => Boolean(c.href));

function EmailCopyButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback
    }
  };

  return (
    <button
      onClick={handleCopy}
      title="Copy email address"
      className="flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--success)] hover:border-emerald-500/40 transition-colors ml-auto flex-shrink-0 cursor-pointer"
      aria-label="Copy email"
    >
      {copied ? <Check size={15} className="text-[var(--success)]" /> : <Copy size={15} />}
    </button>
  );
}

export function Contact() {
  return (
    <Section id="contact" borderTop>
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          label="04 — Contact"
          title="Get In Touch"
          description="I'm open to discussing internships, collaborative projects, or tech ideas. Reach out directly through any of the channels below."
          align="center"
        />

        <div className="flex flex-col gap-3.5">
          {contactChannels.map(({ icon: Icon, label, value, href, hint, canCopy }, index) => (
            <SpotlightCard
              key={label}
              as="a"
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              delay={index * 0.06}
              className="p-4 sm:p-5 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-dim)] border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent)] group-hover:scale-105 transition-transform flex-shrink-0">
                  <Icon size={18} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                      {label}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[var(--text-heading)] truncate">
                    {value}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 hidden sm:block">
                    {hint}
                  </p>
                </div>

                {canCopy ? (
                  <EmailCopyButton email={personal.email} />
                ) : (
                  <ArrowUpRight
                    size={18}
                    className="text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                  />
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center text-xs text-[var(--text-muted)]"
        >
          Feel free to reach out directly via email or connect on LinkedIn and GitHub.
        </motion.p>
      </div>
    </Section>
  );
}
