/**
 * Resolves the playlist against the public iTunes Search API and prints the
 * chosen match per song. Run with `--write` to regenerate app/data/tracks.ts.
 *
 *   node scripts/fetch-metadata.mjs
 *   node scripts/fetch-metadata.mjs --write
 */
import { writeFileSync } from "node:fs";

/**
 * `title` and `film` are exactly as printed on the playlist poster — that is what
 * the site displays. `search` and `aliases` exist only to find the right record
 * in Apple's catalogue, which spells several of these differently.
 */
const PLAYLIST = [
  { id: "pehla-nasha", title: "Pehla Nasha", film: "Jo Jeeta Wohi Sikandar", year: 1992, tint: ["#e8663a", "#7a1c14"] },
  { id: "dheere-dheere-se", title: "Dheere Dheere Se Meri Zindagi Mein Aana", film: "Aashiqui", year: 1990,
    searchYear: 1989, aliases: ["Dheere Dhheere Se Meri Zindagi Mein Aana"], tint: ["#d9a441", "#6b3b12"] },
  { id: "tujhe-dekha-to", title: "Tujhe Dekha To", film: "Dilwale Dulhania Le Jayenge", year: 1995, searchYear: 2003, tint: ["#e2c15a", "#7c4a1d"] },
  { id: "ek-ladki-ko-dekha", title: "Ek Ladki Ko Dekha", film: "1942: A Love Story", year: 1994, search: "1942 A Love Story", tint: ["#8fb7c9", "#1f3b52"] },
  { id: "chura-ke-dil-mera", title: "Chura Ke Dil Mera", film: "Main Khiladi Tu Anari", year: 1994, tint: ["#e2585f", "#5c1220"] },
  { id: "tu-hi-re", title: "Tu Hi Re", film: "Bombay", year: 1995, tint: ["#c9d3a0", "#3d4a22"] },
  { id: "dil-to-pagal-hai", title: "Dil To Pagal Hai", film: "Dil To Pagal Hai", year: 1997, tint: ["#e9b0c4", "#5c1b3a"] },
  { id: "chaiyya-chaiyya", title: "Chaiyya Chaiyya", film: "Dil Se..", year: 1998, search: "Dil Se", tint: ["#e3902f", "#5f2a10"] },
  { id: "kuch-kuch-hota-hai", title: "Kuch Kuch Hota Hai", film: "Kuch Kuch Hota Hai", year: 1998, tint: ["#d7d2c4", "#4b4030"] },
  { id: "pehla-pehla-pyar", title: "Pehla Pehla Pyar Hai", film: "Hum Aapke Hain Koun..!", year: 1994,
    search: "Hum Aapke Hain Koun", aliases: ["Pehla Pehla Pyar"], tint: ["#efc98d", "#7b3f1c"] },
];

// The track title is where a re-recording gives itself away.
const TRACK_REJECT =
  /remix|cover|instrumental|lo-?fi|unplugged|karaoke|revisited|analogue|reprise|mashup|tribute|recreated|slowed|jhankar|dialogue|chillwave|flip|version/i;
// Album names are looser: the real DDLJ soundtrack is filed under a
// "[Dialogues Version]" edition, and its song tracks are the ordinary songs.
const ALBUM_REJECT = /remix|lo-?fi|karaoke|jhankar|chillwave|tribute|cover version/i;

const norm = (s) => (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function filmOf(song) {
  return norm(song.search ?? song.film);
}

function score(result, song) {
  const track = norm(result.trackName);
  const album = norm(result.collectionName);
  const film = filmOf(song);
  const titles = [song.title, ...(song.aliases ?? [])].map(norm);
  const targetYear = song.searchYear ?? song.year;
  const year = Number((result.releaseDate ?? "").slice(0, 4));
  let value = 0;

  const matched = titles.find((t) => track.startsWith(t)) ?? titles.find((t) => track.includes(t));
  if (!matched) return -Infinity;
  value += track.startsWith(matched) ? 4 : 2;

  // The film's own soundtrack beats any compilation that also carries the song.
  if (album === `${film} original motion picture soundtrack`) value += 6;
  else if (album.startsWith(`${film} original motion picture soundtrack`)) value += 3;
  else if (album.includes(film)) value += 2;

  if (year === targetYear) value += 3;
  else if (Math.abs(year - targetYear) <= 1) value += 1;
  if (TRACK_REJECT.test(result.trackName)) value -= 8;
  if (ALBUM_REJECT.test(result.collectionName)) value -= 8;
  if (!result.previewUrl) value -= 6;
  // A title carrying far more words than the target is a different cut.
  value -= Math.max(0, track.split(" ").length - matched.split(" ").length) * 0.25;
  return value;
}

async function search(term) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=25&country=IN`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${term}`);
  return (await response.json()).results ?? [];
}

const resolved = [];
for (const song of PLAYLIST) {
  const results = [
    ...(await search(`${song.title} ${song.search ?? song.film}`)),
    ...(await search(`${song.search ?? song.film} soundtrack`)),
  ];
  const seen = new Set();
  const ranked = results
    .filter((r) => !seen.has(r.trackId) && seen.add(r.trackId))
    .map((r) => ({ r, s: score(r, song) }))
    .filter((x) => Number.isFinite(x.s))
    .sort((a, b) => b.s - a.s);

  const best = ranked[0];
  resolved.push({ song, best });
  console.log(
    `${song.id.padEnd(24)} ${best ? `[${best.s.toFixed(2)}] ${best.r.trackName} — ${best.r.artistName} — ${best.r.collectionName} (${(best.r.releaseDate ?? "").slice(0, 4)})` : "NO MATCH"}`,
  );
  await new Promise((r) => setTimeout(r, 350));
}

if (!process.argv.includes("--write")) process.exit(0);

const rows = resolved.map(({ song, best }) => {
  const r = best?.r;
  const artwork = r?.artworkUrl100?.replace("100x100bb", "600x600bb");
  return `  {
    id: ${JSON.stringify(song.id)},
    title: ${JSON.stringify(song.title)},
    film: ${JSON.stringify(song.film)},
    year: ${song.year},
    artist: ${JSON.stringify(r?.artistName ?? "Unknown")},
    duration: ${r?.trackTimeMillis ? Math.round(r.trackTimeMillis / 1000) : 300},
    src: ${r?.previewUrl ? JSON.stringify(r.previewUrl) : "undefined"},
    srcKind: ${r?.previewUrl ? '"preview"' : '"none"'},
    cover: ${artwork ? JSON.stringify(artwork) : "undefined"},
    album: ${JSON.stringify(r?.collectionName ?? "")},
    itunesId: ${r?.trackId ?? "undefined"},
    tint: ${JSON.stringify(song.tint)},
  },`;
});

const file = `// Generated by scripts/fetch-metadata.mjs on ${new Date().toISOString().slice(0, 10)}
// Metadata, cover artwork and audio come from the public iTunes Search API.
// \`src\` is Apple's 30-second preview stream — the only playable source available
// without a licence. Point \`src\` at a local file in /public/audio and set
// \`srcKind: "full"\` to play a full track instead.

export type Track = {
  id: string;
  title: string;
  film: string;
  year: number;
  /** Credited artists, as returned by iTunes. */
  artist: string;
  /** Full track length in seconds. A loaded audio file's own metadata wins. */
  duration: number;
  src?: string;
  srcKind: "preview" | "full" | "none";
  /** Remote cover art (Apple's artwork CDN) or a local file in /public/covers. */
  cover?: string;
  album: string;
  itunesId?: number;
  /** Vinyl label gradient — [inner, outer] — used when no cover art loads. */
  tint: [string, string];
};

export const tracks: Track[] = [
${rows.join("\n")}
];
`;

writeFileSync(new URL("../app/data/tracks.ts", import.meta.url), file);
console.log("\nwrote app/data/tracks.ts");
