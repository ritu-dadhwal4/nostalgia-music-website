import type { Track } from "../data/tracks";

export function Vinyl({
  track,
  playing,
  size,
}: {
  track: Track;
  playing: boolean;
  size: number;
}) {
  const label = `radial-gradient(circle at 32% 26%, ${track.tint[0]}, ${track.tint[1]} 74%)`;

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div
        className="absolute inset-0 animate-vinyl rounded-full"
        style={{
          animationPlayState: playing ? "running" : "paused",
          backgroundImage: track.cover
            ? `url(${track.cover}), ${label}`
            : label,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="vinyl-grooves absolute inset-0 rounded-full opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_205deg,transparent_0deg,rgba(255,255,255,0.20)_26deg,transparent_62deg,transparent_182deg,rgba(255,255,255,0.13)_206deg,transparent_244deg)]" />
      </div>

      {/* Static furniture: rim light and the spindle hole never rotate. */}
      <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25 shadow-[inset_0_2px_12px_rgba(0,0,0,0.5),0_6px_18px_-8px_rgba(0,0,0,0.9)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
    </div>
  );
}
