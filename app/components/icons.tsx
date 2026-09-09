type IconProps = { className?: string };

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M8.4 5.2a.9.9 0 0 1 1.36-.78l8.1 5.8a.94.94 0 0 1 0 1.56l-8.1 5.8A.9.9 0 0 1 8.4 16.8V5.2Z" />
    </svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <rect x="7" y="5" width="3.6" height="14" rx="1.4" />
      <rect x="13.4" y="5" width="3.6" height="14" rx="1.4" />
    </svg>
  );
}

export function PrevIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <rect x="5" y="6" width="2.2" height="12" rx="1.1" />
      <path d="M18.6 7.1v9.8a.8.8 0 0 1-1.24.66l-7-4.9a.8.8 0 0 1 0-1.32l7-4.9a.8.8 0 0 1 1.24.66Z" />
    </svg>
  );
}

export function NextIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <rect x="16.8" y="6" width="2.2" height="12" rx="1.1" />
      <path d="M5.4 7.1v9.8a.8.8 0 0 0 1.24.66l7-4.9a.8.8 0 0 0 0-1.32l-7-4.9a.8.8 0 0 0-1.24.66Z" />
    </svg>
  );
}

export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15.2V8.8l5.4 3.2L10 15.2Z" />
    </svg>
  );
}

export function SpotifyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.55 14.4a.8.8 0 0 1-1.1.27c-3-1.83-6.77-2.25-11.2-1.24a.8.8 0 1 1-.35-1.56c4.83-1.1 9-.62 12.36 1.43a.8.8 0 0 1 .29 1.1Zm1.24-2.8a1 1 0 0 1-1.37.33c-3.44-2.11-8.67-2.72-12.73-1.49a1 1 0 1 1-.58-1.91c4.64-1.41 10.4-.73 14.35 1.7a1 1 0 0 1 .33 1.37Zm.12-2.92C14.03 8.24 7.53 8.03 3.9 9.13a1.2 1.2 0 1 1-.7-2.3c4.17-1.26 11.35-1.02 15.83 1.64a1.2 1.2 0 0 1-1.23 2.06l.11.15Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.2c-2.66 0-2.99.01-4.04.06-1.05.05-1.76.22-2.39.46a4.8 4.8 0 0 0-1.74 1.13A4.8 4.8 0 0 0 2.7 5.6c-.24.63-.4 1.34-.45 2.39C2.2 9.03 2.19 9.36 2.19 12s.01 2.97.06 4.02c.05 1.05.21 1.76.45 2.39a4.8 4.8 0 0 0 1.13 1.74 4.8 4.8 0 0 0 1.74 1.13c.63.24 1.34.4 2.39.45 1.05.05 1.38.06 4.04.06s2.99-.01 4.04-.06c1.05-.05 1.76-.21 2.39-.45a4.8 4.8 0 0 0 1.74-1.13 4.8 4.8 0 0 0 1.13-1.74c.24-.63.4-1.34.45-2.39.05-1.05.06-1.38.06-4.02s-.01-2.97-.06-4.02c-.05-1.05-.21-1.76-.45-2.39a4.8 4.8 0 0 0-1.13-1.74 4.8 4.8 0 0 0-1.74-1.13c-.63-.24-1.34-.41-2.39-.46C14.99 2.21 14.66 2.2 12 2.2Zm0 1.77c2.61 0 2.92.01 3.95.06.95.04 1.47.2 1.81.34.46.17.79.38 1.13.72.34.34.55.67.72 1.13.14.34.3.86.34 1.81.05 1.03.06 1.34.06 3.95s-.01 2.92-.06 3.95c-.04.95-.2 1.47-.34 1.81a3.03 3.03 0 0 1-.72 1.13c-.34.34-.67.55-1.13.72-.34.14-.86.3-1.81.34-1.03.05-1.34.06-3.95.06s-2.92-.01-3.95-.06c-.95-.04-1.47-.2-1.81-.34a3.03 3.03 0 0 1-1.13-.72 3.03 3.03 0 0 1-.72-1.13c-.14-.34-.3-.86-.34-1.81-.05-1.03-.06-1.34-.06-3.95s.01-2.92.06-3.95c.04-.95.2-1.47.34-1.81.17-.46.38-.79.72-1.13.34-.34.67-.55 1.13-.72.34-.14.86-.3 1.81-.34 1.03-.05 1.34-.06 3.95-.06Zm0 3.01a5.02 5.02 0 1 0 0 10.04 5.02 5.02 0 0 0 0-10.04Zm0 8.28a3.26 3.26 0 1 1 0-6.52 3.26 3.26 0 0 1 0 6.52Zm6.39-8.48a1.17 1.17 0 1 1-2.35 0 1.17 1.17 0 0 1 2.35 0Z" />
    </svg>
  );
}
