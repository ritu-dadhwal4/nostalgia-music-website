Optional. Drop an audio file per track and set its `src` in `app/data/tracks.ts`
(e.g. `src: "/audio/pehla-nasha.m4a"`).

With no `src` — or if the file fails to load — the player runs a demo timeline
against the `duration` declared in `tracks.ts`: the vinyl spins, the seek bar
advances, tracks advance at the end. The transport shows `DEMO` in place of the
track counter so it is never mistaken for silent audio.
