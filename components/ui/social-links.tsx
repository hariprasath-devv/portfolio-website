import type { SocialLink } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PLATFORM_LABEL, SocialIcon } from "./social-icon";

export function SocialLinks({ links, className }: { links: SocialLink[]; className?: string }) {
  if (links.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((link) => (
        <li key={`${link.platform}-${link.url}`}>
          <a
            href={link.url}
            target={link.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={PLATFORM_LABEL[link.platform] ?? link.platform}
            className="glass text-muted hover:text-foreground grid size-11 place-items-center rounded-full transition-all hover:-translate-y-0.5"
          >
            <SocialIcon platform={link.platform} />
          </a>
        </li>
      ))}
    </ul>
  );
}
