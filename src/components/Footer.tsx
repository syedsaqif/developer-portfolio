import { Github, Linkedin, Instagram } from "lucide-react";
import { personal, social } from "@/data/config";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-primary)]/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand Logo */}
        <span className="font-mono text-sm font-bold text-[var(--text-secondary)] tracking-wider">
          <span className="text-[var(--accent)]">&lt;</span>
          {personal.name.toLowerCase().replace(" ", "-")}
          <span className="text-[var(--accent)]">/&gt;</span>
        </span>

        {/* Credit */}
        <p className="text-xs text-[var(--text-muted)]">
          Crafted with 💙 using Next.js &amp; Tailwind CSS.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {social.github && (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <Github size={17} />
            </a>
          )}
          {social.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <Linkedin size={17} />
            </a>
          )}
          {social.instagram && (
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <Instagram size={17} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
