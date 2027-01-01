/**
 * Renders public/og.png (1200 x 630) from Icebow's exact tokens, Mascot SVG, and hero screenshot.
 * Uses ImageMagick (`magick`) and librsvg (`rsvg-convert`). Run with: node scripts/og.mjs
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const tempBase = existsSync("/tmp") ? "/tmp" : tmpdir();
const tempDir = mkdtempSync(join(tempBase, "icebow-og-"));
const shotPngPath = join(tempDir, "shot.png");
const svgPath = join(tempDir, "og.svg");
const shotSrcPath = join(rootDir, "src/assets/shots/light-changes.webp");
const outPath = join(rootDir, "public/og.png");

const bin = (name) => (existsSync(`/opt/homebrew/bin/${name}`) ? `/opt/homebrew/bin/${name}` : name);

try {
  // Resize the hero screenshot to match the exact bezel width (1080px) at high quality.
  execFileSync(bin("magick"), [shotSrcPath, "-resize", "1080x", shotPngPath]);
  const shotBase64 = readFileSync(shotPngPath).toString("base64");

  // Compute chip x positions cleanly (monospace 14px approx 8.4px/char + 28px padding).
  const chips = [
    { label: "Claude Code", width: 120, accent: true },
    { label: "Codex", width: 74, accent: true },
    { label: "agy", width: 58, accent: true },
    { label: "20 agents + ACP", width: 158, accent: false },
  ];
  let cx = 66;
  const chipSvg = chips
    .map((chip) => {
      const x = cx;
      cx += chip.width + 10;
      const fill = chip.accent ? "#e1efec" : "#ffffff";
      const stroke = chip.accent ? "#b7dad3" : "#d6d3c8";
      const textFill = chip.accent ? "#1a6b5f" : "#464e4b";
      return `
    <g transform="translate(${x}, 288)">
      <rect width="${chip.width}" height="32" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="1" />
      <text x="${chip.width / 2}" y="20.5" text-anchor="middle" font-family="JetBrains Mono, Menlo, monospace" font-size="13.5" font-weight="500" fill="${textFill}">${chip.label}</text>
    </g>`;
    })
    .join("");

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="prism" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2fb4ff" />
      <stop offset="22%" stop-color="#5ce4ff" />
      <stop offset="45%" stop-color="#9ef5db" />
      <stop offset="66%" stop-color="#f8eab0" />
      <stop offset="84%" stop-color="#ffb98c" />
      <stop offset="100%" stop-color="#ff6ea9" />
    </linearGradient>

    <radialGradient id="glow-center" cx="50%" cy="35%" r="48%">
      <stop offset="0%" stop-color="#2a9d8f" stop-opacity="0.11" />
      <stop offset="100%" stop-color="#2a9d8f" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow-right" cx="76%" cy="24%" r="36%">
      <stop offset="0%" stop-color="#3bacff" stop-opacity="0.10" />
      <stop offset="100%" stop-color="#3bacff" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow-left" cx="24%" cy="28%" r="34%">
      <stop offset="0%" stop-color="#ffb98c" stop-opacity="0.13" />
      <stop offset="100%" stop-color="#ffb98c" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="og-bow" gradientUnits="userSpaceOnUse" cx="512" cy="620" r="400">
      <stop offset="0.71" stop-color="#2FB4FF" />
      <stop offset="0.768" stop-color="#5CE4FF" />
      <stop offset="0.8318" stop-color="#A2FAE0" />
      <stop offset="0.884" stop-color="#FFF5BC" />
      <stop offset="0.9362" stop-color="#FFB98C" />
      <stop offset="1" stop-color="#FF66AA" />
    </radialGradient>
    <linearGradient id="og-legs" gradientUnits="userSpaceOnUse" x1="112" x2="912" y1="0" y2="0">
      <stop offset="0" stop-color="#FF66AA" />
      <stop offset="0.0319" stop-color="#FFB98C" />
      <stop offset="0.058" stop-color="#FFF5BC" />
      <stop offset="0.0841" stop-color="#A2FAE0" />
      <stop offset="0.116" stop-color="#5CE4FF" />
      <stop offset="0.145" stop-color="#2FB4FF" />
      <stop offset="0.855" stop-color="#2FB4FF" />
      <stop offset="0.884" stop-color="#5CE4FF" />
      <stop offset="0.9159" stop-color="#A2FAE0" />
      <stop offset="0.942" stop-color="#FFF5BC" />
      <stop offset="0.9681" stop-color="#FFB98C" />
      <stop offset="1" stop-color="#FF66AA" />
    </linearGradient>
    <linearGradient id="og-ice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" />
      <stop offset="0.45" stop-color="#EEF4FF" />
      <stop offset="1" stop-color="#9DC0FF" />
    </linearGradient>
    <linearGradient id="og-eye" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1B0E57" />
      <stop offset="1" stop-color="#4A2FB8" />
    </linearGradient>

    <filter id="window-shadow" x="-8%" y="-8%" width="116%" height="124%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#151918" flood-opacity="0.14" />
    </filter>
    <filter id="pill-shadow" x="-10%" y="-20%" width="120%" height="160%">
      <feDropShadow dx="0" dy="1" stdDeviation="2" flood-color="#000000" flood-opacity="0.05" />
    </filter>
    <filter id="hand-shadow" x="-25%" y="-25%" width="150%" height="170%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#14087A" flood-opacity="0.32" />
    </filter>

    <clipPath id="shot-clip">
      <rect x="60" y="340" width="1080" height="310" rx="12" />
    </clipPath>
  </defs>

  <!-- Base background & soft ambient hero glow -->
  <rect width="1200" height="630" fill="#f6f5f0" />
  <rect width="1200" height="630" fill="url(#glow-center)" />
  <rect width="1200" height="630" fill="url(#glow-right)" />
  <rect width="1200" height="630" fill="url(#glow-left)" />
  <rect width="1200" height="4" fill="url(#prism)" />

  <!-- Top bar: Brand + status pill -->
  <g transform="translate(52, 26)">
    <rect width="36" height="36" rx="10" fill="#ffffff" stroke="#dfddd4" stroke-width="1" filter="url(#pill-shadow)" />
    <g transform="translate(7, 9) scale(0.0258)">
      <path transform="translate(-86, -194)" fill="#1c786a" d="M112 712V612a400 400 0 0 1 800 0v100h-92V612a308 308 0 0 0-616 0v100Z" />
      <path transform="translate(-86, -194)" fill="#151918" fill-rule="evenodd" d="M264 712V612a248 248 0 0 1 496 0v100ZM473 488c-22 0-40 28-40 63s18 63 40 63 40-28 40-63-18-63-40-63Zm142 0c-22 0-40 28-40 63s18 63 40 63 40-28 40-63-18-63-40-63Z" />
      <rect transform="translate(-86, -194)" fill="#151918" x="92" y="770" width="840" height="100" rx="50" />
    </g>
    <text x="48" y="26" font-family="SF Pro Display, Helvetica Neue, sans-serif" font-size="22" font-weight="650" letter-spacing="-0.4" fill="#151918">Icebow</text>
  </g>

  <g transform="translate(778, 27)" filter="url(#pill-shadow)">
    <rect width="370" height="34" rx="17" fill="#ffffff" stroke="#dfddd4" stroke-width="1" />
    <circle cx="19" cy="17" r="6.5" fill="#1c786a" fill-opacity="0.2" />
    <circle cx="19" cy="17" r="3.8" fill="#1c786a" />
    <text x="34" y="22" font-family="SF Pro Display, Helvetica Neue, sans-serif" font-size="14" font-weight="500" fill="#464e4b">Free &amp; open source · Mac, Windows, Linux &amp; browser</text>
  </g>

  <!-- Hero Headline & Subtitle -->
  <text x="600" y="130" text-anchor="middle" font-family="SF Pro Display, Helvetica Neue, sans-serif" font-size="54" font-weight="700" letter-spacing="-1.6" fill="#151918">One workspace for all</text>
  <text x="600" y="186" text-anchor="middle" font-family="SF Pro Display, Helvetica Neue, sans-serif" font-size="54" font-weight="700" letter-spacing="-1.6" fill="#151918">your coding agents</text>

  <text x="600" y="224" text-anchor="middle" font-family="SF Pro Display, Helvetica Neue, sans-serif" font-size="18.5" font-weight="400" fill="#555d5a">Run Claude Code, Codex, agy and 17 more agents side by side across every</text>
  <text x="600" y="250" text-anchor="middle" font-family="SF Pro Display, Helvetica Neue, sans-serif" font-size="18.5" font-weight="400" fill="#555d5a">computer you own—move sessions, run teams, and steer from your phone.</text>

  <!-- Agent chips -->
  ${chipSvg}

  <!-- Mascot body peeking from behind window top bezel -->
  <g transform="translate(1002, 265) scale(0.132)">
    <g transform="translate(-104, -212)">
      <path d="M112 620a400 400 0 0 1 800 0h-116a284 284 0 0 0-568 0Z" fill="url(#og-bow)" />
      <path d="M112 619h116v105H112ZM796 619h116v105H796Z" fill="url(#og-legs)" />
      <path d="M114 724V620a398 398 0 0 1 796 0v104" fill="none" stroke="#fff" stroke-opacity="0.65" stroke-width="4" />
      <path d="M228 760V620a284 284 0 0 1 568 0v140Z" fill="url(#og-ice)" />
      <g transform="translate(-12, 0)">
        <ellipse cx="472" cy="554" rx="34" ry="59" fill="url(#og-eye)" />
        <ellipse cx="602" cy="554" rx="34" ry="59" fill="url(#og-eye)" />
      </g>
    </g>
  </g>

  <!-- Window Bezel & App Screenshot -->
  <g filter="url(#window-shadow)">
    <rect x="52" y="332" width="1096" height="320" rx="18" fill="#f2f1eb" stroke="#c8c5ba" stroke-width="1" />
  </g>
  <rect x="60" y="340" width="1080" height="310" rx="12" fill="#f4f3ee" stroke="#dfddd4" stroke-width="1" />
  <image x="60" y="340" width="1080" height="660" clip-path="url(#shot-clip)" href="data:image/png;base64,${shotBase64}" />

  <!-- Mascot hands resting on top edge of bezel -->
  <g transform="translate(1002, 326) scale(0.132)">
    <g transform="translate(-104, -680)" filter="url(#hand-shadow)">
      <ellipse cx="316" cy="746" rx="68" ry="55" fill="url(#og-ice)" />
      <ellipse cx="708" cy="746" rx="68" ry="55" fill="url(#og-ice)" />
    </g>
  </g>
</svg>`;

  writeFileSync(svgPath, svg);
  execFileSync(bin("rsvg-convert"), ["-w", "1200", "-h", "630", "-o", outPath, svgPath]);
  console.log(`Rendered ${outPath} (1200x630)`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
