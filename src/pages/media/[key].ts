import type { APIRoute } from "astro";
import { contentApiBase } from "~/lib/connection";
import { MEDIA_KEY, fetchMediaIndex } from "~/lib/clientLogos";
import { assertKeyAccepted, siteKeyHeaders } from "~/lib/siteKey";

/**
 * An image uploaded in the Website-CMS → `/media/{key}` (2026-12-22, the logo
 * band). The visitor's browser never calls the API: the API's media routes sit
 * behind this site's key, so this server fetches the bytes and passes them on.
 *
 * Only a key the media index lists is fetched, and the type served is the one
 * the CMS sniffed from the bytes, never what the response claims. An SVG can
 * carry script; served with `nosniff` and a sandboxing CSP it runs nothing,
 * even when opened on its own.
 *
 * A key always names the same bytes (the CMS mints a new key per upload), so
 * the browser may keep the image for good. The page cache does not store this
 * route (`src/middleware.ts`): a stored copy would lose these headers, and a
 * deleted logo would stay reachable.
 */
const IMAGE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  "Cache-Control": "public, max-age=31536000, immutable",
  "X-Robots-Tag": "noindex",
};

const notFound = () =>
  new Response("Not found", {
    status: 404,
    headers: { "Cache-Control": "no-store" },
  });

export const GET: APIRoute = async ({ params }) => {
  const key = params.key ?? "";
  if (!MEDIA_KEY.test(key)) return notFound();
  const entry = (await fetchMediaIndex())[key];
  if (entry === undefined) return notFound();
  try {
    const url = new URL(`${contentApiBase()}/media/${key}`);
    const res = await fetch(url, {
      headers: siteKeyHeaders(),
      signal: AbortSignal.timeout(10_000),
    });
    assertKeyAccepted(res, url);
    if (!res.ok) return notFound();
    return new Response(new Uint8Array(await res.arrayBuffer()), {
      headers: { ...IMAGE_HEADERS, "Content-Type": entry.mime },
    });
  } catch (err) {
    console.warn(`[tds-landingpage] media ${key} fetch failed:`, err);
    return notFound();
  }
};
