/**
 * Points app/globals.css at whatever two images are sitting in public/bg,
 * under their own filenames — no renaming required.
 *
 *   node scripts/link-bg.mjs
 *
 * Desktop vs mobile is decided by the filename first (desktop/wide/landscape
 * vs mobile/tall/portrait/phone), and by pixel aspect ratio when the names say
 * nothing. Rewrites only the two url() lines between the BG markers.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BG_DIR = new URL("../public/bg/", import.meta.url);
const CSS = new URL("../app/globals.css", import.meta.url);
const IMAGE = /\.(png|jpe?g|webp|avif)$/i;

const DESKTOP_HINT = /desktop|wide|landscape|horizontal|16x9|\blg\b/i;
const MOBILE_HINT = /mobile|tall|portrait|vertical|phone|9x16|\bsm\b/i;

/** Intrinsic size without pulling in an image library. */
function dimensions(buffer) {
  if (buffer.readUInt32BE(0) === 0x89504e47) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length - 9) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      // SOF0..SOF15, skipping the four non-frame markers in that range.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc, 0xd8].includes(marker)) {
        return {
          height: buffer.readUInt16BE(offset + 5),
          width: buffer.readUInt16BE(offset + 7),
        };
      }
      offset += 2 + length;
    }
  }
  return null;
}

const files = readdirSync(BG_DIR).filter((name) => IMAGE.test(name));
if (files.length < 2) {
  console.error(
    `Need two images in public/bg — found ${files.length}${files.length ? `: ${files.join(", ")}` : ""}.`,
  );
  process.exit(1);
}

let desktop = files.find((f) => DESKTOP_HINT.test(f) && !MOBILE_HINT.test(f));
let mobile = files.find((f) => MOBILE_HINT.test(f) && !DESKTOP_HINT.test(f));

if (!desktop || !mobile) {
  const measured = files
    .map((name) => {
      const size = dimensions(readFileSync(join(BG_DIR.pathname, name)));
      return size ? { name, ratio: size.width / size.height } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.ratio - a.ratio);
  if (measured.length < 2) {
    console.error("Could not read dimensions; name the files so one says desktop/wide and the other mobile/tall.");
    process.exit(1);
  }
  desktop ??= measured[0].name;
  mobile ??= measured.at(-1).name;
}

if (desktop === mobile) {
  console.error(`Both plates resolved to ${desktop}. Rename one, or use desktop/mobile in the filenames.`);
  process.exit(1);
}

// Spaces and other odd characters survive a filename, but not a raw CSS url().
const href = (name) => `/bg/${encodeURI(name)}`;

const css = readFileSync(CSS, "utf8")
  .replace(
    /(\/\* BG:desktop \*\/\s*\n\s*background-image:\s*\n?\s*)url\("[^"]*"\)/,
    `$1url("${href(desktop)}")`,
  )
  .replace(
    /(\/\* BG:mobile \*\/\s*\n\s*background-image:\s*\n?\s*)url\("[^"]*"\)/,
    `$1url("${href(mobile)}")`,
  );

writeFileSync(CSS, css);
console.log(`landscape → /bg/${desktop}\nportrait  → /bg/${mobile}`);
