"use client";

import { useCallback, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, KeyboardEvent } from "react";
import { formatTime } from "../lib/format";

export function SeekBar({
  position,
  duration,
  onSeek,
  className = "",
  knob = "hover",
}: {
  position: number;
  duration: number;
  onSeek: (seconds: number) => void;
  className?: string;
  /** Desktop reveals the knob on hover; touch has no hover, so mobile keeps it. */
  knob?: "hover" | "always";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrubbing, setScrubbing] = useState(false);
  const ratio = duration > 0 ? Math.min(1, Math.max(0, position / duration)) : 0;
  const percent = `${ratio * 100}%`;

  const seekToClientX = useCallback(
    (clientX: number) => {
      const element = trackRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0) return;
      const next = (clientX - rect.left) / rect.width;
      onSeek(Math.min(1, Math.max(0, next)) * duration);
    },
    [duration, onSeek],
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    setScrubbing(true);
    seekToClientX(event.clientX);
    // Capture keeps the drag alive outside the 24px hit area; it can reject a
    // pointer the browser no longer considers active, which must not eat the seek.
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* drag stays bound to the element */
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!scrubbing) return;
    seekToClientX(event.clientX);
  };

  const endScrub = (event: ReactPointerEvent<HTMLDivElement>) => {
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      /* already released */
    }
    setScrubbing(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 15 : 5;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      onSeek(position + step);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      onSeek(position - step);
    } else if (event.key === "Home") {
      event.preventDefault();
      onSeek(0);
    } else if (event.key === "End") {
      event.preventDefault();
      onSeek(duration);
    }
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endScrub}
      onPointerCancel={endScrub}
      onKeyDown={onKeyDown}
      className={`group relative flex h-6 w-full touch-none items-center outline-none ${className}`}
    >
      <div className="relative h-[3px] w-full rounded-full bg-white/15">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-accent shadow-[0_0_10px_1px] shadow-accent/50"
          style={{ width: percent }}
        />
        <div
          className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream shadow-[0_1px_6px_rgba(0,0,0,0.6)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${
            knob === "always" || scrubbing ? "opacity-100" : "opacity-0"
          }`}
          style={{ left: percent }}
        />
      </div>
    </div>
  );
}
