import { Mail } from "lucide-react";
import { email, contactLinks } from "@/data/contact";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  DiscordIcon,
  LineIcon,
} from "@/components/icons/SocialIcons";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LinkedIn: LinkedinIcon,
  GitHub: GithubIcon,
  Instagram: InstagramIcon,
  Discord: DiscordIcon,
  Line: LineIcon,
};

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16">
      <div className="flex flex-col gap-10 border-t border-white/10 pt-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-display text-2xl font-medium text-foreground">
            Let&apos;s build something.
          </p>
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-accent"
          >
            <Mail size={16} />
            {email}
          </a>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {contactLinks.map((link) => {
            const Icon = iconMap[link.label];
            if (link.href) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </a>
              );
            }
            return (
              <span
                key={link.label}
                className="flex items-center gap-2 text-sm text-foreground/60"
              >
                <Icon className="h-4 w-4" />
                {link.handle}
              </span>
            );
          })}
        </div>
      </div>

      <p className="mt-12 font-mono text-xs text-foreground/30">
        © {new Date().getFullYear()} by Auveta Rizky Pratama
      </p>
    </footer>
  );
}
