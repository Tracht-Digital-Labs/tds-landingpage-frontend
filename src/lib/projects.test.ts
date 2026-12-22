import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import type { ReferenceCardData } from "./caseCards";
import type { ResolvedDemo } from "./demos";
import type { DesignStudy } from "./designStudies";
import type { OwnProject } from "./ownProjects";
import { HOME_PROJECT_EXCLUDED, HOME_PROJECT_LIMIT, HOME_PROJECT_PICKS, PROJECTS_SLUG, selectHomeProjects } from "./projects";
import { SITEMAP_ENTRIES } from "./sitemap";

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

const cases = ["a", "b"].map((id) => ({ id }) as ReferenceCardData);
const projects = ["p1", "wparted", "kanlo", "pi-imager-android"].map((id) => ({ id }) as OwnProject);
const demos = ["d1", "demo3", "d2"].map((id) => ({ definition: { id } }) as ResolvedDemo);
const studies = ["s1", "s2"].map((id) => ({ id }) as DesignStudy);
const keys = (pool: Parameters<typeof selectHomeProjects>[0], limit?: number) =>
  selectHomeProjects(pool, limit).map((entry) => entry.key);

describe("the home page's project selection", () => {
  it("shows at most four: client work, then the picks in their order", () => {
    expect(HOME_PROJECT_LIMIT).toBe(4);
    expect(keys({ cases, projects, demos, studies })).toEqual([
      "case:a",
      "case:b",
      "demo:demo3",
      "project:pi-imager-android",
    ]);
  });

  it("stays full when a pick's demo host is down, without WParted or Kanlo", () => {
    const shown = keys({ cases, projects, demos: [], studies });
    expect(shown).toEqual(["case:a", "case:b", "project:pi-imager-android", "project:p1"]);
    const sparse = keys({ cases: [], projects, demos: [], studies: [] }, 10);
    for (const key of HOME_PROJECT_EXCLUDED) expect(sparse).not.toContain(key);
  });

  it("never exceeds the limit, and keeps client work when space is short", () => {
    expect(keys({ cases, projects, demos, studies }, 2)).toEqual(["case:a", "case:b"]);
    expect(keys({ cases, projects, demos, studies }, 3)).toEqual(["case:a", "case:b", "demo:demo3"]);
  });

  it("names only picks that exist in the catalog", async () => {
    const { ownProjects } = await import("./ownProjects");
    const { demoDefinitions } = await import("./demoCatalog");
    const known = new Set([
      ...ownProjects.map((project) => `project:${project.id}`),
      ...demoDefinitions.map((demo) => `demo:${demo.id}`),
    ]);
    for (const key of [...HOME_PROJECT_PICKS, ...HOME_PROJECT_EXCLUDED]) expect(known.has(key), key).toBe(true);
  });
});

describe("the home page and the overview", () => {
  const home = read("src/components/HomePage.astro");
  const section = read("src/components/sections/ProjectReferences.astro");
  const tile = read("src/components/ui/ProjectTile.astro");

  it("combines client work and samples in one section", () => {
    expect(home).toMatch(/<ProjectReferences \/>/);
    expect(home).not.toMatch(/<CustomerCases|<Showcase/);
  });

  it("links to the overview under the tiles", () => {
    expect(section.indexOf("projects-more__link")).toBeGreaterThan(section.indexOf("project-rows"));
    expect(section).toMatch(/href=\{projectsHref\(lang\)\}/);
  });

  it("puts no pill over a row's title and names a sample's origin under its sentence", () => {
    const row = read("src/components/ui/ProjectRow.astro");
    expect(row).not.toMatch(/project-row__origin/);
    expect(row).toMatch(/example\.key\.startsWith\("case:"\) \? null : example\.origin/);
    expect(row.indexOf("project-row__note")).toBeGreaterThan(row.indexOf("project-row__text"));
  });

  it("labels client work on every grid", () => {
    expect(tile).toMatch(/Kundenprojekt/);
    expect(tile).toMatch(/Client project/);
  });

  it("is a page in both languages and in the sitemap", () => {
    expect(read("src/pages/projekte.astro")).toMatch(/lang="de"/);
    expect(read("src/pages/en/projects.astro")).toMatch(/lang="en"/);
    const entry = SITEMAP_ENTRIES.find((row) => row.de === PROJECTS_SLUG.de);
    expect(entry?.en).toBe(PROJECTS_SLUG.en);
  });
});
