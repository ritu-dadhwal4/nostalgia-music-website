# किराना दुकान — 90's Bollywood

A single-page nostalgia radio: one street corner, one glass player, ten songs.

**Full written walkthrough:** [Build the Viral Nostalgia Music Website With Claude Code](https://aboveyellow.com/blog/nostalgia-music-website-claude-code) — the background prompts, the build prompt, a line-by-line explanation of what it asks for, and the five things that go wrong the first time.

Next.js 16 (App Router, `app/` at the root), React 19, Tailwind CSS v4 via
`@theme` tokens in `app/globals.css` — no `tailwind.config`, no CSS-in-JS, no
component library, no state manager.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
```

## Backgrounds — what you need to do

Save the two plates into `public/bg/` under **whatever names they already
have**, then:

```bash
npm run bg
```

That rewrites the two `url()` lines in `app/globals.css` to the real filenames.
It picks landscape vs portrait from the filename first (`desktop`/`wide`/
`landscape` vs `mobile`/`tall`/`portrait`/`phone`), falling back to the images'
own aspect ratio. Spaces and capitals in filenames are fine.

`.hero-bg` uses the landscape plate and swaps to the portrait plate inside
`@media (orientation: portrait)` — two separately composed images, never a crop
of one another. A colour-matched gradient sits underneath, so a missing plate
degrades to a sky-to-ground wash rather than a black screen.

## Playlist and audio

`app/data/tracks.ts` is generated — do not hand-edit it unless you mean to:

```bash
npm run metadata   # re-resolve the playlist against the iTunes Search API
```

`scripts/fetch-metadata.mjs` holds the ten songs from the poster and resolves
each against Apple's public catalogue, preferring the film's own *Original
Motion Picture Soundtrack* over compilations, remixes, Jhankar Beats and
dialogue cuts. Titles and film names displayed on the site are the poster's;
artist, album, full-track duration, cover art and audio come from the API.

**Audio is Apple's 30-second preview stream** — the only playable source for
these recordings that does not need a licence, so the transport prints
`PREVIEW` next to the counter and the duration reads `0:30`. To play a full
track you need to supply the audio yourself:

1. drop a licensed file into `public/audio/`
2. point that track's `src` at it (e.g. `/audio/pehla-nasha.m4a`)
3. set `srcKind: "full"` — the `PREVIEW` tag disappears

A track with no `src` at all, or whose source fails to load, falls back to a
demo timeline against the declared duration and prints `DEMO`. Cover art is
hotlinked from Apple's artwork CDN; drop a local file in `public/covers/` and
set `cover` to override it.

The listener count is **not** real — no live listener feed exists, so it
carries a `demo` chip and reads "simulated count · not live".

## Layout

`app/page.tsx` is a server component holding exactly five things: the fixed
background plate (`-z-20`) with its darkening gradient, the fixed
`feTurbulence` grain (`-z-10`, `mix-blend-soft-light`, `pointer-events-none`),
the fixed top row (clock / listener count / socials), the Devanagari title, and
the player. `<main>` is `isolate`, so those negative z-indexes stay contained.

Every fixed edge uses `max(1rem, env(safe-area-inset-*))` and the viewport
export sets `viewportFit: "cover"`, so nothing tucks under a notch or home bar.

The title is HTML text in Tiro Devanagari Hindi (via `next/font/google`),
`clamp(64px, 8vw, 140px)` on desktop and `clamp(40px, 12vw, 72px)` on mobile,
split across two balanced lines at `leading-[1.12]` so the vowel marks stay
clear of each other.

## The player

`app/components/Player.tsx` renders two separate blocks — `hidden sm:flex` for
the desktop pill, `sm:hidden` for the stacked mobile card. One `<audio>`
element sits outside both, so crossing the breakpoint never restarts or
duplicates playback.

Keyboard: <kbd>Space</kbd>/<kbd>K</kbd> play/pause, <kbd>←</kbd>/<kbd>→</kbd>
seek ±5s, <kbd>N</kbd>/<kbd>P</kbd> next/previous. The seek bar is a
`role="slider"` with its own arrow, <kbd>Home</kbd> and <kbd>End</kbd> handling
(<kbd>Shift</kbd> for 15s steps); its knob is hover-only on desktop and always
visible on touch. Every control clears a 44px touch target on mobile.
Everything honours `prefers-reduced-motion`.
