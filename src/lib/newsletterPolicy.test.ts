import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("keeps the newsletter section the blog's signup form links to", () => {
  const policy = readFileSync("src/pages/legal/datenschutz.astro", "utf8");
  expect(policy).toContain('id="newsletter"');
});
