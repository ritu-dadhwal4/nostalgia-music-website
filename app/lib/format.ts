/** 275 -> "4:35". Negative and NaN inputs collapse to "0:00". */
export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/** 3 -> "03" for the cassette-style track counter. */
export function pad2(n: number) {
  return String(n).padStart(2, "0");
}
