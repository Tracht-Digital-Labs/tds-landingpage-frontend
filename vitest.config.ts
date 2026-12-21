import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import { mediaColoursPlugin } from "./scripts/media-colours.mjs";
import { mediaVersionsPlugin } from "./scripts/media-versions.mjs";

/**
 * Unit-test harness for the landingpage's framework-agnostic logic. Astro
 * stays on `npm run type-check`; this covers `src/lib` helpers and React
 * islands.
 *
 * The default environment is `node`, NOT jsdom. jsdom used to be the default
 * "so island tests work", but no suite in this repo ever touched a DOM global
 * — and constructing a jsdom per test file cost more than two minutes of the
 * ~15s run, i.e. the overwhelming majority of it. A suite that does need a
 * document opts in per file with a docblock, which is also the only place a
 * reader can see that it needs one:
 *
 *   // @vitest-environment jsdom
 *
 * `src/lib/scrollLock.test.ts` is the current example.
 */

/**
 * Node 25+ ships its own `localStorage` global, empty and without a backing
 * file, and it shadows jsdom's: every suite that touches storage failed with
 * "reading 'clear'" (a11yPrefs, splash). The flag switches Node's off; CI on
 * Node 22 has no such global and gets no flag.
 */
const nodeMajor = Number(process.versions.node.split(".")[0]);
const execArgv = nodeMajor >= 25 ? ["--no-experimental-webstorage"] : [];
export default defineConfig({
  plugins: [
    mediaVersionsPlugin(fileURLToPath(new URL("./public", import.meta.url))),
    mediaColoursPlugin(fileURLToPath(new URL("./public", import.meta.url))),
  ],
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    environment: "node",
    execArgv,
  },
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
