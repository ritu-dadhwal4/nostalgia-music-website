import { Clock } from "./components/Clock";
import { HindiTitle } from "./components/HindiTitle";
import { Player } from "./components/Player";
import { Socials } from "./components/Socials";
import { TunedIn } from "./components/TunedIn";
import { site } from "./data/site";
import { tracks } from "./data/tracks";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      {/* 1 — the street corner. Landscape and portrait are separate plates. */}
      <div className="hero-bg fixed inset-0 -z-20 bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/60" />
        {/* The shopfront is a bright red wall exactly where the chrome sits, so
            the station row needs its own scrim to stay readable. */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/55 via-black/20 to-transparent" />
      </div>

      {/* 2 — film grain over everything, nothing catchable by the pointer. */}
      <div className="grain pointer-events-none fixed inset-0 -z-10 opacity-[0.18] mix-blend-soft-light" />

      {/* 3 — station chrome. */}
      <div className="fixed inset-x-0 top-0 z-10 grid grid-cols-3 items-start pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))]">
        <Clock />
        <div className="justify-self-center pt-1">
          <TunedIn seed={site.listenersSeed} />
        </div>
        <div className="justify-self-end">
          <Socials />
        </div>
      </div>

      {/* 4 — the title, over the sky. */}
      <HindiTitle />

      {/* 5 — the centrepiece. */}
      <Player tracks={tracks} />
    </main>
  );
}
