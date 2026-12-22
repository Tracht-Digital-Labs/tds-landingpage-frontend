import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * The logo band and the route that serves its images. What has to hold:
 *
 *  - only an entry with a name and an existing image is shown, and a bad entry
 *    drops alone, never the band,
 *  - nothing is baked in: no block or no image means no band,
 *  - the image route serves only a key the CMS lists, with the type the CMS
 *    sniffed and headers that keep an SVG from running anything.
 */

vi.mock("./cms", () => ({ fetchBlocks: vi.fn(async () => ({})) }));
vi.mock("./connection", () => ({ contentApiBase: () => "https://api.example/content" }));
vi.mock("./siteKey", () => ({
  readContentJson: vi.fn(async () => ({ media: {} })),
  siteKeyHeaders: () => ({ "X-Site-Key": "test" }),
  assertKeyAccepted: () => {},
}));

const cms = await import("./cms");
const siteKey = await import("./siteKey");
const { contentCache } = await import("./contentCache");
const { BAND_MIN_PER_HALF, logoBandCopy, logoBandFor, parseLogoBand, repeatsPerHalf } = await import("./clientLogos");
const { GET } = await import("../pages/media/[key]");

const A = "a1b2c3d4e5f6a1b2c3d4e5f6";
const B = "b1b2c3d4e5f6a1b2c3d4e5f6";
const media = { [A]: { mime: "image/svg+xml" as const }, [B]: { mime: "image/png" as const } };

beforeEach(() => {
  contentCache.invalidate();
  vi.mocked(cms.fetchBlocks).mockReset();
  vi.mocked(cms.fetchBlocks).mockResolvedValue({});
  vi.mocked(siteKey.readContentJson).mockReset();
  vi.mocked(siteKey.readContentJson).mockResolvedValue({ media });
  vi.unstubAllGlobals();
});

describe("parseLogoBand", () => {
  it("keeps entries with a name and an uploaded image, in the editor's order", () => {
    const band = parseLogoBand(
      {
        label: "Kundschaft",
        items: [
          { name: "Hof Meerheck", image: B },
          { name: "Astera GbR", image: A },
        ],
      },
      media,
      "de",
    );
    expect(band).toEqual({
      label: "Kundschaft",
      logos: [
        { key: B, name: "Hof Meerheck", src: `/media/${B}` },
        { key: A, name: "Astera GbR", src: `/media/${A}` },
      ],
    });
  });

  it("drops a bad entry alone: no name, an unknown or malformed key, or no object", () => {
    const band = parseLogoBand(
      {
        items: [
          { name: "  ", image: A },
          { name: "Gelöscht", image: "c1b2c3d4e5f6a1b2c3d4e5f6" },
          { name: "Pfad", image: "../../etc/passwd" },
          "Astera",
          { name: "Hof Meerheck", image: B },
        ],
      },
      media,
      "de",
    );
    expect(band.logos.map((logo) => logo.name)).toEqual(["Hof Meerheck"]);
  });

  it("has no baked-in logos: without a block there is nothing to show", () => {
    expect(parseLogoBand(undefined, media, "de")).toEqual({ label: logoBandCopy.de.label, logos: [] });
    expect(parseLogoBand({ items: "x" }, media, "en")).toEqual({ label: logoBandCopy.en.label, logos: [] });
  });

  it("never builds a link: an entry's only address is this site's image route", () => {
    const band = parseLogoBand({ items: [{ name: "X", image: A, href: "https://evil.example" }] }, media, "de");
    expect(band.logos[0]).toEqual({ key: A, name: "X", src: `/media/${A}` });
  });
});

describe("logoBandFor", () => {
  it("lets the English page stand on the German logos until its own block has some", async () => {
    vi.mocked(cms.fetchBlocks).mockImplementation(async (lang) =>
      lang === "de" ? { client_logos: { items: [{ name: "Hof Meerheck", image: B }] } } : {},
    );
    const band = await logoBandFor("en");
    expect(band.label).toBe(logoBandCopy.en.label);
    expect(band.logos.map((logo) => logo.key)).toEqual([B]);
  });

  it("drops an image whose type the CMS does not serve", async () => {
    vi.mocked(siteKey.readContentJson).mockResolvedValue({ media: { [A]: { mime: "text/html" } } });
    vi.mocked(cms.fetchBlocks).mockResolvedValue({ client_logos: { items: [{ name: "X", image: A }] } });
    expect((await logoBandFor("de")).logos).toEqual([]);
  });
});

describe("the loop", () => {
  it("fills each half with enough logos to be wider than the band", () => {
    for (const count of [1, 2, 3, 5, 8, 16, 17]) {
      expect(repeatsPerHalf(count) * count, String(count)).toBeGreaterThanOrEqual(BAND_MIN_PER_HALF);
    }
    expect(repeatsPerHalf(0)).toBe(0);
  });
});

describe("GET /media/{key}", () => {
  const call = (key: string) => GET({ params: { key } } as unknown as Parameters<typeof GET>[0]) as Promise<Response>;

  it("serves a listed image with the sniffed type and headers that run nothing", async () => {
    const fetchMock = vi.fn(async (_url: URL | string, _init?: RequestInit) => new Response("<svg/>", { headers: { "Content-Type": "text/html" } }));
    vi.stubGlobal("fetch", fetchMock);
    const res = await call(A);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("image/svg+xml");
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(res.headers.get("Content-Security-Policy")).toContain("sandbox");
    expect(res.headers.get("Cache-Control")).toContain("immutable");
    expect(String(fetchMock.mock.calls[0]?.[0])).toBe(`https://api.example/content/media/${A}`);
  });

  it("answers 404 without asking the API for a key the CMS does not list", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect((await call("c1b2c3d4e5f6a1b2c3d4e5f6")).status).toBe(404);
    expect((await call("../legal/agb")).status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 404, not cached, when the API fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("down", { status: 502 })));
    const res = await call(B);
    expect(res.status).toBe(404);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });
});
