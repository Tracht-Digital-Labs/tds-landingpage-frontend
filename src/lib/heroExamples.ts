/**
 * The hero carousel's cards (2026-12-02, asked for): every project this site
 * shows on `/projekte`, in the overview's order, each with the service it
 * stands for. The hero's H1 names that service while its card is in front
 * (`heroTopics`), so the headline and the work beside it say the same thing.
 *
 * A client case without an approved screenshot has no picture and stays out;
 * every other entry has one.
 */
import { businessCardCopy, BUSINESS_CARD_PREVIEW } from "./businessCard";
import type { ReferenceCardData } from "./caseCards";
import { DEMO_KINDS, DEMO_ORIGINS, DEMO_PREVIEW } from "./demoCatalog";
import { demoTextFor, type ResolvedDemo } from "./demos";
import { coverView, type DesignStudy } from "./designStudies";
import type { Lang } from "./i18n";
import { PREVIEW_VARIANT_WIDTHS, srcsetFor } from "./imageVariants";
import { mediaColour } from "./mediaColour";
import { mediaSrc } from "./mediaSrc";
import type { OwnProject } from "./ownProjects";
import { projectDetailHref } from "./projectDetails";
import { projectsHref } from "./projects";
import { referenceCases } from "./references";
import type { ServiceId } from "./services";

export interface HeroExample {
  key: string;
  title: string;
  /** Set when the title is in another language than the page (a German demo on /en/). */
  titleLang?: string;
  kind: string;
  /** One or two sentences on the work, for the home page's rows; absent where there is none. */
  text?: string;
  origin: string;
  service: ServiceId;
  href: string;
  src: string;
  srcset?: string;
  /** The picture's average colour, the hero's ground while it is in front. */
  ground?: string;
  width: number;
  height: number;
}

/** The H1's first words per service; the rest of the H1 is {@link heroTitleSuffix}. */
export const heroTopics: Record<ServiceId, Record<Lang, string>> = {
  panels: { de: "Kundenportale", en: "Customer portals" },
  process: { de: "Digitale Abläufe", en: "Digital workflows" },
  "web-presence": { de: "Websites", en: "Websites" },
  solutions: { de: "Eigene Software", en: "Custom software" },
  consulting: { de: "Digitalisierungsberatung", en: "Digitalisation advice" },
};

export const heroTitleSuffix: Record<Lang, string> = {
  de: "für Ihren Betrieb",
  en: "for your business",
};

export interface HeroPool {
  cases: readonly ReferenceCardData[];
  projects: readonly OwnProject[];
  demos: readonly ResolvedDemo[];
  studies: readonly DesignStudy[];
}

/** A case's most specific service: the first one that is not the website itself. */
const caseService = (id: string): ServiceId => {
  const services = referenceCases.find((entry) => entry.id === id)?.services ?? [];
  return services.find((service) => service !== "web-presence") ?? "web-presence";
};

export function heroExamples(pool: HeroPool, lang: Lang): HeroExample[] {
  const fallback = projectsHref(lang);
  const href = (key: string) => projectDetailHref(key, lang) ?? fallback;
  const clientBadge = lang === "de" ? "Kundenprojekt" : "Client project";
  const card = businessCardCopy[lang];

  const cases = pool.cases.flatMap((entry): HeroExample[] =>
    entry.preview
      ? [
          {
            key: `case:${entry.id}`,
            title: entry.reference.title,
            kind: entry.reference.context,
            text: entry.reference.result,
            origin: clientBadge,
            service: caseService(entry.id),
            href: href(`case:${entry.id}`),
            src: mediaSrc(entry.preview.src),
            ground: mediaColour(entry.preview.src),
            srcset: srcsetFor(entry.preview.src, PREVIEW_VARIANT_WIDTHS, entry.preview.width, mediaSrc),
            width: entry.preview.width,
            height: entry.preview.height,
          },
        ]
      : [],
  );

  const projects = pool.projects.map(
    (project): HeroExample => ({
      key: `project:${project.id}`,
      title: project.copy[lang].title,
      kind: project.copy[lang].kind,
      text: project.copy[lang].text,
      origin: DEMO_ORIGINS.own[lang],
      service: project.service,
      href: href(`project:${project.id}`),
      src: mediaSrc(project.image[lang]),
      ground: mediaColour(project.image[lang]),
      ...DEMO_PREVIEW,
    }),
  );

  const businessCard: HeroExample = {
    key: "business-card",
    title: card.title,
    kind: card.kind,
    text: card.text,
    origin: card.eyebrow,
    service: "web-presence",
    href: href("business-card"),
    src: mediaSrc(BUSINESS_CARD_PREVIEW),
    ground: mediaColour(BUSINESS_CARD_PREVIEW),
    srcset: srcsetFor(BUSINESS_CARD_PREVIEW, PREVIEW_VARIANT_WIDTHS, DEMO_PREVIEW.width, mediaSrc),
    ...DEMO_PREVIEW,
  };

  const demos = pool.demos.map((demo): HeroExample => {
    const text = demoTextFor(demo, lang);
    const key = `demo:${demo.definition.id}`;
    return {
      key,
      title: text.title,
      titleLang: text.textLang && text.textLang.split("-")[0] !== lang ? text.textLang : undefined,
      kind: DEMO_KINDS[demo.definition.kind][lang],
      text: text.description ?? undefined,
      origin: DEMO_ORIGINS[demo.definition.origin][lang],
      service: "web-presence",
      href: href(key),
      src: mediaSrc(demo.preview),
      ground: mediaColour(demo.preview),
      srcset: srcsetFor(demo.preview, PREVIEW_VARIANT_WIDTHS, demo.previewWidth, mediaSrc),
      width: demo.previewWidth,
      height: demo.previewHeight,
    };
  });

  const studies = pool.studies.map((study): HeroExample => {
    const cover = coverView(study);
    const key = `study:${study.id}`;
    return {
      key,
      title: study.title,
      kind: DEMO_KINDS[study.kind][lang],
      text: study.description[lang],
      origin: DEMO_ORIGINS.study[lang],
      service: "web-presence",
      href: href(key),
      src: mediaSrc(cover.src),
      ground: mediaColour(cover.src),
      srcset: srcsetFor(cover.src, PREVIEW_VARIANT_WIDTHS, cover.width, mediaSrc),
      width: cover.width,
      height: cover.height,
    };
  });

  return [...cases, ...projects, businessCard, ...demos, ...studies];
}
