"use client";

import { useEffect, useRef } from "react";
import type { Track } from "../data/tracks";
import { formatTime, pad2 } from "../lib/format";
import { SeekBar } from "./SeekBar";
import { Vinyl } from "./Vinyl";
import { usePlayback } from "./usePlayback";
import { NextIcon, PauseIcon, PlayIcon, PrevIcon } from "./icons";

/**
 * A flat white/10 fill reads as a grey slab. Glass needs the vertical falloff,
 * the saturation boost behind it, and the 1px inner highlight along the top.
 */
const GLASS =
  "border border-white/10 bg-gradient-to-b from-white/[0.15] to-white/[0.055] backdrop-blur-3xl backdrop-saturate-[1.7] shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]";

const GHOST_BUTTON =
  "grid place-items-center rounded-full text-cream/65 transition duration-200 hover:bg-white/10 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95";

const PLAY_BUTTON =
  "grid place-items-center rounded-full bg-cream text-ink shadow-[0_6px_16px_-6px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.7)] transition duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95";

const SOURCE_LABEL = {
  full: "",
  preview: "PREVIEW",
  demo: "DEMO",
} as const;

const SOURCE_HINT = {
  full: undefined,
  preview: "30-second preview from Apple's catalogue — add a licensed file for the full track",
  demo: "Demo timeline — no playable audio source for this track",
} as const;

export function Player({ tracks }: { tracks: Track[] }) {
  const {
    audioRef,
    audioHandlers,
    track,
    index,
    count,
    playing,
    position,
    duration,
    sourceKind,
    toggle,
    next,
    prev,
    seek,
  } = usePlayback(tracks);

  // Keeps the key handler off the 10Hz position updates.
  const positionRef = useRef(position);
  positionRef.current = position;

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      // `event.target` is the window for programmatic dispatch, so feature-test
      // before touching element APIs — a throw here would kill every shortcut.
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName) ||
          target.closest('[role="slider"]'))
      ) {
        return;
      }
      if (event.code === "Space" || event.key === " " || event.key === "k") {
        event.preventDefault();
        toggle();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        seek(positionRef.current + 5);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        seek(positionRef.current - 5);
      } else if (event.key === "n") {
        next();
      } else if (event.key === "p") {
        prev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev, seek, toggle]);

  const playLabel = playing ? "Pause" : "Play";
  const sourceLabel = SOURCE_LABEL[sourceKind];
  const counter = `${pad2(index + 1)}/${pad2(count)}`;

  return (
    <section
      aria-label="Player"
      className="mt-auto w-full max-w-xl pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]"
    >
      {/* One element for both layouts: switching breakpoints never restarts or
          duplicates playback. */}
      {track.src ? (
        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
          {...audioHandlers}
        />
      ) : null}

      {/* Live region so a screen reader hears the track change, not the ticking clock. */}
      <p aria-live="polite" className="sr-only">
        {`${playing ? "Playing" : "Paused"}: ${track.title} by ${track.artist}, from ${track.film}, ${track.year}`}
      </p>

      {/* ---------- desktop: one horizontal pill ---------- */}
      <div className={`hidden items-center gap-4 rounded-full p-3 pr-5 sm:flex ${GLASS}`}>
        <Vinyl track={track} playing={playing} size={80} />

        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold leading-tight text-cream">
            {track.title}
          </p>
          <p className="mt-0.5 truncate text-[12.5px] leading-tight text-white/70">
            {track.artist}
          </p>
          <p className="truncate text-[11px] leading-tight text-white/45">
            {track.film} · {track.year}
          </p>
          <SeekBar
            className="mt-0.5"
            position={position}
            duration={duration}
            onSeek={seek}
          />
        </div>

        <div className="shrink-0 text-right text-[10.5px] leading-tight tabular-nums text-cream/60">
          <div>
            {formatTime(position)}
            <span className="mx-1 text-cream/30">/</span>
            {formatTime(duration)}
          </div>
          <div
            className="mt-0.5 text-[9px] tracking-[0.16em] text-cream/40"
            title={SOURCE_HINT[sourceKind]}
          >
            {sourceLabel || counter}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous track"
            className={`${GHOST_BUTTON} size-9`}
          >
            <PrevIcon className="size-[18px]" />
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={playLabel}
            title={SOURCE_HINT[sourceKind]}
            className={`${PLAY_BUTTON} size-11`}
          >
            {playing ? (
              <PauseIcon className="size-[18px]" />
            ) : (
              <PlayIcon className="size-[19px] translate-x-[1px]" />
            )}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next track"
            className={`${GHOST_BUTTON} size-9`}
          >
            <NextIcon className="size-[18px]" />
          </button>
        </div>
      </div>

      {/* ---------- mobile: stacked card ---------- */}
      <div className={`overflow-hidden rounded-3xl p-4 sm:hidden ${GLASS}`}>
        <div className="flex items-center gap-3.5">
          <Vinyl track={track} playing={playing} size={64} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold leading-tight text-cream">
              {track.title}
            </p>
            <p className="mt-1 truncate text-[12.5px] leading-tight text-white/70">
              {track.artist}
            </p>
            <p className="mt-0.5 truncate text-[11px] leading-tight text-white/45">
              {track.film} · {track.year}
            </p>
          </div>
        </div>

        <SeekBar
          className="mt-2.5"
          position={position}
          duration={duration}
          onSeek={seek}
          knob="always"
        />

        <div className="flex items-center justify-between text-[10.5px] tabular-nums text-cream/60">
          <span>{formatTime(position)}</span>
          <span
            className="text-[9px] tracking-[0.16em] text-cream/40"
            title={SOURCE_HINT[sourceKind]}
          >
            {sourceLabel ? `${counter} · ${sourceLabel}` : counter}
          </span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-7">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous track"
            className={`${GHOST_BUTTON} size-11`}
          >
            <PrevIcon className="size-[22px]" />
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={playLabel}
            title={SOURCE_HINT[sourceKind]}
            className={`${PLAY_BUTTON} size-14`}
          >
            {playing ? (
              <PauseIcon className="size-[22px]" />
            ) : (
              <PlayIcon className="size-[23px] translate-x-[1px]" />
            )}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next track"
            className={`${GHOST_BUTTON} size-11`}
          >
            <NextIcon className="size-[22px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
