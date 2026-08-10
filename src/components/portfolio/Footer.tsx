import { Mail } from "lucide-react";
import { profile } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-16 md:px-12">
      <Reveal>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="display-md text-foreground/85">{profile.name}</p>
            <p className="eyebrow mt-4">{profile.disciplines}</p>
          </div>
          <nav aria-label="Social" className="flex items-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              aria-label="GitHub"
              className="text-foreground/60 transition-colors hover:text-accent"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              aria-label="LinkedIn"
              className="text-foreground/60 transition-colors hover:text-accent"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="hover"
              aria-label="Email"
              className="text-foreground/60 transition-colors hover:text-accent"
            >
              <Mail className="h-5 w-5" aria-hidden />
            </a>
          </nav>
        </div>
        <p className="mt-14 text-xs text-muted-foreground">
          © 2026 Abhiram. All rights reserved.
        </p>
      </Reveal>
    </footer>
  );
}
