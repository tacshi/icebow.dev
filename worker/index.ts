/**
 * Sends /get/<system> to that system's file in Icebow's latest release, so a link to it never
 * grows old. The version comes from the release's own update manifest, which GitHub serves without
 * the limits of its API.
 */

const RELEASES = "https://github.com/tacshi/Icebow/releases";
const FRESH_SECONDS = 300;

const FILES: Record<string, (version: string) => string> = {
  mac: (version) => `Icebow-${version}-macos-arm64.dmg`,
  windows: (version) => `Icebow-${version}-windows-x64-setup.exe`,
  android: (version) => `Icebow-${version}-android-aarch64.apk`,
};

interface Env {
  ASSETS: Fetcher;
}

async function latest(): Promise<string | undefined> {
  try {
    const answer = await fetch(`${RELEASES}/latest/download/latest.json`, {
      headers: { "user-agent": "icebow.dev" },
      cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": FRESH_SECONDS, "400-599": 0 } },
      signal: AbortSignal.timeout(5000),
    });
    if (!answer.ok) return undefined;
    const { version } = await answer.json<{ version?: unknown }>();
    return typeof version === "string" && /^\d+\.\d+\.\d+$/.test(version) ? version : undefined;
  } catch {
    return undefined;
  }
}

function sentTo(where: string): Response {
  return new Response(null, { status: 302, headers: { location: where, "cache-control": "no-store" } });
}

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    const file = FILES[pathname.replace(/^\/get\//, "")];
    if (!file) return env.ASSETS.fetch(request);
    const version = await latest();
    // Without a version to name, GitHub's own page of releases is the next best place.
    return sentTo(version ? `${RELEASES}/download/v${version}/${file(version)}` : RELEASES);
  },
} satisfies ExportedHandler<Env>;
