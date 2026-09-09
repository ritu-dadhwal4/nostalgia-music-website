/**
 * "Kirayana Shop" in Devanagari, split across two balanced lines.
 * Purely presentational HTML text — it sits above the background and grain
 * layers and takes no pointer events, so it can never block the player.
 */
export function HindiTitle() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(max(1rem,env(safe-area-inset-top))+4.25rem)] z-0 flex justify-center px-[max(1.25rem,env(safe-area-inset-left))] sm:top-[calc(max(1rem,env(safe-area-inset-top))+9vh)]">
      <h1
        lang="hi"
        className="font-devanagari text-center leading-[1.12] text-white [text-shadow:0_3px_28px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.4),0_1px_2px_rgba(0,0,0,0.35)] text-[clamp(40px,12vw,72px)] sm:text-[clamp(64px,8vw,140px)]"
      >
        <span className="block">किराना</span>
        <span className="block">दुकान</span>
      </h1>
    </div>
  );
}
