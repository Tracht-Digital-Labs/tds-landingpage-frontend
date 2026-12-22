import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LANDING_FIND_SPOTS } from "./seasonFinds";

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : path.endsWith(".astro") ? [path] : [];
  });

describe("the hidden figures' places", () => {
  const marks = files("src").flatMap((file) =>
    [...readFileSync(file, "utf8").matchAll(/<(\w+)[^>]*\bdata-season-find="([^"]+)"/g)].map(([, tag, id]) => ({ file, tag, id })),
  );

  it("marks every listed place exactly once, and nothing unlisted", () => {
    expect(marks.map((mark) => mark.id).sort()).toEqual([...LANDING_FIND_SPOTS].sort());
  });

  it("never marks a link or a button, since a button inside one is invalid", () => {
    for (const mark of marks) expect(["a", "button"], `${mark.file}: ${mark.id}`).not.toContain(mark.tag);
  });
});
