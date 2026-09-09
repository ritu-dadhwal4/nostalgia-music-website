import { site } from "../data/site";
import { InstagramIcon, SpotifyIcon, YouTubeIcon } from "./icons";

const ICONS = {
  YouTube: YouTubeIcon,
  Spotify: SpotifyIcon,
  Instagram: InstagramIcon,
};

export function Socials() {
  return (
    <nav aria-label="Elsewhere" className="flex items-center gap-1.5 sm:gap-2">
      {site.socials.map((social) => {
        const Icon = ICONS[social.label];
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="grid size-8 place-items-center sm:size-9 rounded-full border border-white/10 bg-gradient-to-b from-white/[0.15] to-white/[0.055] text-cream/75 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl backdrop-saturate-[1.7] transition duration-200 hover:-translate-y-0.5 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Icon className="size-4 sm:size-[17px]" />
          </a>
        );
      })}
    </nav>
  );
}
