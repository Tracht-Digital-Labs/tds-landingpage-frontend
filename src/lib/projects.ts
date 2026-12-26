/**
 * The project overview: its address, its copy and the home page's selection.
 *
 * The home page shows a handful of tiles under one heading and links to
 * `/projekte`, where every piece of work stands in four groups. Client work and
 * samples share a section, so the origin badge on each tile is what keeps them
 * apart. A tile without one would mislead.
 *
 * Type-only imports: `sitemap.ts` and `cache.ts` read the slug from here, and
 * `cache.ts` must not reach the content modules at runtime (docs/agents/content-cms.md).
 */
import type { ReferenceCardData } from "./caseCards";
import type { ResolvedDemo } from "./demos";
import type { DesignStudy } from "./designStudies";
import type { Lang } from "./i18n";
import type { OwnProject } from "./ownProjects";

export const PROJECTS_SLUG: Record<Lang, string> = {
  de: "/projekte",
  en: "/en/projects",
};

export function projectsHref(lang: Lang): string {
  return PROJECTS_SLUG[lang];
}

/** The "Stand" line, `dateModified` and the sitemap's `lastmod`. Raise it when the page's copy changes. */
export const PROJECTS_UPDATED_AT = "2026-12-26";

/** Six divides into the one, two and three columns the home grid uses, so no row is left half empty. */
export const HOME_PROJECT_LIMIT = 4;

export type ProjectEntry =
  | { kind: "case"; key: string; card: ReferenceCardData }
  | { kind: "project"; key: string; project: OwnProject }
  | { kind: "demo"; key: string; demo: ResolvedDemo }
  | { kind: "study"; key: string; study: DesignStudy }
  | { kind: "business-card"; key: string };

export interface ProjectPool {
  cases: readonly ReferenceCardData[];
  projects: readonly OwnProject[];
  demos: readonly ResolvedDemo[];
  studies: readonly DesignStudy[];
}

export const caseEntry = (card: ReferenceCardData): ProjectEntry => ({ kind: "case", key: `case:${card.id}`, card });
export const projectEntry = (project: OwnProject): ProjectEntry => ({ kind: "project", key: `project:${project.id}`, project });
export const demoEntry = (demo: ResolvedDemo): ProjectEntry => ({ kind: "demo", key: `demo:${demo.definition.id}`, demo });
export const studyEntry = (study: DesignStudy): ProjectEntry => ({ kind: "study", key: `study:${study.id}`, study });

/**
 * The best work after the client cases (2026-12-22, asked for: the best
 * projects on the home page), in this order: the demo that shows a
 * management panel, the Android app. Code-owned; a key the pool does not
 * hold (a demo host that is down) is skipped.
 */
export const HOME_PROJECT_PICKS: readonly string[] = ["demo:demo3", "project:pi-imager-android"];

/**
 * Never featured on the home page (2026-12-22, asked for: WParted and Kanlo
 * out of the highlighted references), not even to fill a gap; WParted's
 * website goes with the program. All three stay on `/projekte`.
 */
export const HOME_PROJECT_EXCLUDED: readonly string[] = ["project:wparted", "project:wparted-website", "project:kanlo"];

/**
 * The rows on the home page: every client case first, then the picks, then
 * whatever else there is (demos, own projects, studies), so the list stays
 * full when a pick is missing.
 */
export function selectHomeProjects(pool: ProjectPool, limit = HOME_PROJECT_LIMIT): ProjectEntry[] {
  const rest = [
    ...pool.demos.map(demoEntry),
    ...pool.projects.map(projectEntry),
    ...pool.studies.map(studyEntry),
  ];
  const byKey = new Map(rest.map((entry) => [entry.key, entry]));
  const picks = HOME_PROJECT_PICKS.flatMap((key) => byKey.get(key) ?? []);
  const others = rest.filter(
    (entry) => !HOME_PROJECT_PICKS.includes(entry.key) && !HOME_PROJECT_EXCLUDED.includes(entry.key),
  );
  return [...pool.cases.map(caseEntry), ...picks, ...others].slice(0, limit);
}

export const projectsCopy = {
  de: {
    home: {
      headline: "Projekte und",
      headlineAccent: "Referenzen.",
      more: "Mehr Projekte",
    },
    page: {
      back: "Zurück zur Startseite",
      backNav: "Seitenpfad",
      home: "Startseite",
      name: "Projekte und Referenzen",
      headline: "Projekte und",
      headlineAccent: "Referenzen.",
      answer:
        "Tracht Digital Solutions mit Sitz nahe Hamburg zeigt hier Kundenprojekte, eigene Projekte, Beispielseiten und Designstudien. An jeder Kachel steht, zu welcher Gruppe sie gehört.",
      jump: "Zu den Gruppen springen",
      ctaLead: "Ein eigenes Projekt besprechen",
      cta: "Erstgespräch vereinbaren",
    },
    groups: {
      cases: { title: "Kundenprojekte", lead: "Abgeschlossene Arbeit, veröffentlicht mit Freigabe." },
      own: { title: "Eigene Projekte", lead: "Eigene Programme und Seiten, veröffentlicht oder in Entwicklung." },
      demos: { title: "Beispielseiten", lead: "Laufende Demos zum Durchklicken, keine Kundenaufträge." },
      studies: { title: "Designstudien", lead: "Entwürfe für erfundene Marken, keine Kundenaufträge." },
    },
  },
  en: {
    home: {
      headline: "Projects and",
      headlineAccent: "references.",
      more: "More projects",
    },
    page: {
      back: "Back to the home page",
      backNav: "Breadcrumb",
      home: "Home",
      name: "Projects and references",
      headline: "Projects and",
      headlineAccent: "references.",
      answer:
        "Tracht Digital Solutions, based near Hamburg, shows client projects, own projects, example sites and design studies here. Every tile says which group it belongs to.",
      jump: "Jump to a group",
      ctaLead: "Discuss a project of your own",
      cta: "Arrange an initial consultation",
    },
    groups: {
      cases: { title: "Client projects", lead: "Finished work, published with approval." },
      own: { title: "Own projects", lead: "Own programs and pages, released or in development." },
      demos: { title: "Example sites", lead: "Running demos to click through, not client work." },
      studies: { title: "Design studies", lead: "Drafts for invented brands, not client work." },
    },
  },
} as const;
