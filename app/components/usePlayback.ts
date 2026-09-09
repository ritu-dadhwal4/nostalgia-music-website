"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import type { Track } from "../data/tracks";

const TICK_MS = 100;

/**
 * Drives the transport for a fixed queue.
 *
 * A track with a `src` plays through a single real <audio> element, shared by
 * both layouts. A track without one — or whose source fails to load — falls
 * back to a "demo" timeline that advances against the declared duration, so
 * the player stays operable and never implies audio it does not have.
 */
export function usePlayback(tracks: Track[]) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [metaDuration, setMetaDuration] = useState<number | null>(null);
  const [broken, setBroken] = useState<Record<string, true>>({});

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const positionRef = useRef(0);

  const track = tracks[index];
  const isDemo = !track.src || Boolean(broken[track.id]);
  const duration = metaDuration ?? track.duration;
  /** What the listener is actually hearing, for the transport's status tag. */
  const sourceKind: "full" | "preview" | "demo" = isDemo ? "demo" : track.srcKind === "full" ? "full" : "preview";

  const setPos = useCallback((value: number) => {
    positionRef.current = value;
    setPosition(value);
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      setIndex((nextIndex + tracks.length) % tracks.length);
      setMetaDuration(null);
      setPos(0);
    },
    [setPos, tracks.length],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  const prev = useCallback(() => {
    // Same as every cassette deck: rewind first, skip back only if already at the top.
    if (positionRef.current > 3) {
      setPos(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
      return;
    }
    goTo(index - 1);
  }, [goTo, index, setPos]);

  const toggle = useCallback(() => setPlaying((value) => !value), []);

  const seek = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(duration, seconds));
      setPos(clamped);
      if (audioRef.current && !isDemo) audioRef.current.currentTime = clamped;
    },
    [duration, isDemo, setPos],
  );

  // A server-rendered <audio preload="metadata"> can fire loadedmetadata before
  // React hydrates, so read the duration off the element once on mount too.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isDemo) return;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setMetaDuration(audio.duration);
    }
  }, [index, isDemo]);

  // Real audio: keep the element in step with `playing` and the current track.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isDemo) return;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, isDemo, index]);

  // Demo timeline.
  useEffect(() => {
    if (!playing || !isDemo) return;
    let last = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const delta = (now - last) / 1000;
      last = now;
      const value = positionRef.current + delta;
      if (value >= duration) {
        setPos(duration);
        next();
        return;
      }
      setPos(value);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [playing, isDemo, duration, next, setPos]);

  const audioHandlers = useMemo(
    () => ({
      onLoadedMetadata: (event: SyntheticEvent<HTMLAudioElement>) => {
        const value = event.currentTarget.duration;
        if (Number.isFinite(value) && value > 0) setMetaDuration(value);
      },
      onTimeUpdate: (event: SyntheticEvent<HTMLAudioElement>) => {
        setPos(event.currentTarget.currentTime);
      },
      onEnded: () => next(),
      onError: () => setBroken((value) => ({ ...value, [track.id]: true })),
    }),
    [next, setPos, track.id],
  );

  return {
    audioRef,
    audioHandlers,
    track,
    index,
    count: tracks.length,
    playing,
    position,
    duration,
    isDemo,
    sourceKind,
    toggle,
    next,
    prev,
    seek,
  };
}
