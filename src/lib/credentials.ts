/**
 * The certificates shown on the qualifications page — code-owned, like
 * `demoCatalog.ts` and `references.ts`.
 *
 * ### Why these live in code and not in the CMS
 *
 * Every field below is printed on a document: the title, the partner, the day
 * it was completed, the hours it took, the skills it names and the certificate
 * id. A content editor may rewrite the words this site says about itself; a
 * record of what somebody completed is not that, and an editable one would be
 * a claim nobody could check. The page shows the certificate ITSELF as a
 * picture for the same reason — the paper is the evidence, the text beside it
 * is only a caption.
 *
 * ### What these are, and what they are not
 *
 * All thirteen are completed LinkedIn Learning paths. Several carry a
 * partner's logo — Microsoft, Atlassian, Docker, Moz — and that partner wrote
 * the content; none of them is a vendor exam or an academic degree. The page
 * says so in one sentence directly under the lead, and `credentials.test.ts`
 * checks the sentence is still there. Without it the Microsoft wordmark on the
 * paper reads as a certification it is not.
 *
 * ### The order
 *
 * Groups first, in the order below, and inside a group by how close the
 * subject is to the work this business sells. That is a judgement, so it is
 * written down once here rather than re-decided in every component: the page
 * renders the groups in this order, and the "Wieso ich?" teaser takes the
 * first three entries of the flat list.
 *
 * `durationMinutes` and `completedAt` are transcribed from the PDF, never
 * derived. The PDFs are committed beside the images they produced
 * (`src/assets/certificates/`), so any line here can be checked against its
 * source without leaving the repository.
 */
import { CREDENTIAL_ASSET_DIR, credentialImageSrc } from "./credentialMeta";
import type { Lang } from "./i18n";

export { CREDENTIAL_ASSET_DIR, credentialImageSrc };

/** Localized route segments. Both trees really serve these — see `sitemap.ts`. */
export const CREDENTIALS_SLUG: Record<Lang, string> = {
  de: "/qualifikationen",
  en: "/en/qualifications",
};

export function credentialsHref(lang: Lang): string {
  return CREDENTIALS_SLUG[lang];
}

/**
 * ISO date of the last change to this page's committed copy — the "Stand"
 * line, the `dateModified` of its `WebPage`, and the entry's `lastmod` in the
 * sitemap. Raise it when a certificate or the surrounding copy changes.
 */
export const CREDENTIALS_UPDATED_AT = "2026-12-26";

export type CredentialGroupId = "web" | "projects" | "operations" | "data";

/**
 * The four headings, in display order.
 *
 * Closed, like `DEMO_KINDS`: a certificate whose subject fits none of these
 * means the list is wrong, not that a fifth heading should be invented at the
 * call site.
 */
export const CREDENTIAL_GROUPS = {
  web: {
    de: { title: "Web & Sichtbarkeit", lead: "Suchmaschinen, Inhalte und Sichtbarkeit in KI-Antworten." },
    en: { title: "Web & visibility", lead: "Search engines, content and visibility in AI answers." },
  },
  projects: {
    de: { title: "Projekte & Prozesse", lead: "Anforderungen aufnehmen, Vorhaben planen und steuern." },
    en: { title: "Projects & processes", lead: "Gathering requirements, planning and steering projects." },
  },
  operations: {
    de: { title: "Technik & Betrieb", lead: "Server, Sicherheit, Versionsverwaltung und Cloud." },
    en: { title: "Engineering & operations", lead: "Servers, security, version control and the cloud." },
  },
  data: {
    de: { title: "Daten & KI", lead: "Daten auswerten und KI im Arbeitsalltag einsetzen." },
    en: { title: "Data & AI", lead: "Analysing data and using AI in day-to-day work." },
  },
} as const satisfies Record<CredentialGroupId, Record<Lang, { title: string; lead: string }>>;

/** The groups in display order — one list, so nothing can iterate them differently. */
export const CREDENTIAL_GROUP_ORDER: readonly CredentialGroupId[] = [
  "web",
  "projects",
  "operations",
  "data",
];

export interface Credential {
  /** Stable identity, and the basename of the image and the source PDF. */
  id: string;
  group: CredentialGroupId;
  /**
   * The official title, exactly as printed.
   *
   * NOT translated, and not localizable: it is the name of a document. The
   * German page shows the English title and explains it in the note beside it,
   * which is what a translated title would only pretend to do.
   */
  title: string;
  /** Who issued it and, where there is one, whose content it is. */
  issuer: string;
  /** The day the path was completed, as printed (YYYY-MM-DD, UTC). */
  completedAt: string;
  /** Course length in minutes, as printed. */
  durationMinutes: number;
  /** "Top skills covered", in the order the certificate lists them. */
  skills: readonly string[];
  /** The certificate id printed at the foot of the document. */
  certificateId: string;
  /** One sentence, in the language of the page: what it is good for here. */
  note: Record<Lang, string>;
}

export const credentials: readonly Credential[] = [
  // ── Web & Sichtbarkeit ────────────────────────────────────────────────────
  {
    id: "seo-moz",
    group: "web",
    title: "Search Engine Optimization Professional Certificate by Moz",
    issuer: "LinkedIn Learning · Moz",
    completedAt: "2026-09-27",
    durationMinutes: 292,
    skills: ["AI for Marketing", "Search Engine Optimization (SEO)", "SEO Copywriting"],
    certificateId: "cae4d56b67d967880a57a63d13fea751f8eef40b2f29447f0f918a80347f511c",
    note: {
      de: "Suchmaschinenoptimierung, Texte für die Suche und KI im Marketing.",
      en: "Search engine optimization, copywriting for search and AI in marketing.",
    },
  },

  // ── Projekte & Prozesse ───────────────────────────────────────────────────
  {
    id: "project-management-microsoft",
    group: "projects",
    title: "Career Essentials in Project Management by Microsoft and LinkedIn",
    issuer: "LinkedIn Learning · Microsoft",
    completedAt: "2026-09-16",
    durationMinutes: 878,
    skills: ["Budget Development", "Project Management", "Project Communications"],
    note: {
      de: "Vorhaben planen, Budgets führen, Beteiligte auf dem Laufenden halten.",
      en: "Planning work, running a budget, keeping everyone informed.",
    },
    certificateId: "d971058a0ce9b44f0a16f414250eea69547513dab7ff331e7074b8748435aabe",
  },
  {
    id: "business-analysis-microsoft",
    group: "projects",
    title: "Career Essentials in Business Analysis by Microsoft and LinkedIn",
    issuer: "LinkedIn Learning · Microsoft",
    completedAt: "2026-09-17",
    durationMinutes: 779,
    skills: ["Requirements Gathering", "Project Management", "Business Analysis"],
    certificateId: "f7757a4cdaf249fc4bde9f7b6f8d6b74f4c6d93d38af20132d107b717a8c8e19",
    note: {
      de: "Anforderungen erheben und Geschäftsabläufe analysieren.",
      en: "Gathering requirements and analysing business processes.",
    },
  },
  {
    id: "agile-project-management-atlassian",
    group: "projects",
    title: "Atlassian Agile Project Management Professional Certificate",
    issuer: "LinkedIn Learning · Atlassian",
    completedAt: "2026-08-30",
    durationMinutes: 471,
    skills: ["Jira", "Agile Methodologies", "Agile Project Management"],
    certificateId: "2c2909c060e7c4c8a019cfc5548bcb4b23a2ffeaef91b1cd72042f7148565c8a",
    note: {
      de: "Projekte in kurzen Etappen planen und steuern, mit Jira.",
      en: "Planning and running projects in short stages, with Jira.",
    },
  },
  {
    id: "itsm-atlassian",
    group: "projects",
    title: "Atlassian IT Service Management (ITSM) Professional Certificate",
    issuer: "LinkedIn Learning · Atlassian",
    completedAt: "2026-08-30",
    durationMinutes: 339,
    skills: ["IT Service Management", "IT Management Monitoring", "Change Management"],
    certificateId: "4de1f4d0f9d06c7cf63acb4814ce796954c363f584e002e4914a4761634dd713",
    note: {
      de: "Störungen und Änderungen im IT-Betrieb erfassen und Zuständigkeiten regeln.",
      en: "Recording faults and changes in IT operations and assigning responsibilities.",
    },
  },
  {
    id: "product-management-aha",
    group: "projects",
    title: "Aha! Product Management Professional Certificate",
    issuer: "LinkedIn Learning · Aha!",
    completedAt: "2026-09-16",
    durationMinutes: 337,
    skills: ["Product Management", "Product Road Mapping", "Product Strategy"],
    certificateId: "25d633b13b4728fb458fed1edf67a1b4ebcc05ba3ce47cba9993160916067284",
    note: {
      de: "Produkte planen: Strategie, Prioritäten und Roadmap.",
      en: "Planning products: strategy, priorities and roadmap.",
    },
  },

  // ── Technik & Betrieb ─────────────────────────────────────────────────────
  {
    id: "penetration-testing-cybrary",
    group: "operations",
    title: "Penetration Testing Professional Certificate by Cybrary",
    issuer: "LinkedIn Learning · Cybrary",
    completedAt: "2026-09-28",
    durationMinutes: 735,
    skills: ["Ethical Hacking", "Penetration Testing"],
    certificateId: "9a2b2e6c565cea7034b57f0f880598942e11ab0e1c0e1e47f7a83fd648ee421d",
    note: {
      de: "Sicherheitslücken mit den Methoden von Angreifern finden.",
      en: "Finding security gaps with the methods attackers use.",
    },
  },
  {
    id: "github-career-essentials",
    group: "operations",
    title: "Career Essentials in GitHub Professional Certificate",
    issuer: "LinkedIn Learning · GitHub",
    completedAt: "2026-08-30",
    durationMinutes: 260,
    skills: ["GitHub"],
    certificateId: "d1a879fb782c650064bc202b63def3ab42c6b1bd657f5f1e6d2c0d91b2a726be",
    note: {
      de: "Versionsverwaltung: Änderungen am Code nachvollziehen und zurücknehmen.",
      en: "Version control: tracing changes to the code and undoing them.",
    },
  },
  {
    id: "docker-foundations",
    group: "operations",
    title: "Docker Foundations Professional Certificate",
    issuer: "LinkedIn Learning · Docker",
    completedAt: "2026-08-30",
    durationMinutes: 222,
    skills: ["Containerization", "Docker Products"],
    certificateId: "55ca84d7121bbebb26e2f14d8a157b17d9b857e1b8ee7d206653dd43622976c9",
    note: {
      de: "Anwendungen in Containern betreiben, lokal und auf dem Server.",
      en: "Running applications in containers, locally and on the server.",
    },
  },
  {
    id: "azure-essentials-microsoft",
    group: "operations",
    title: "Microsoft Azure Essentials Professional Certificate by Microsoft and LinkedIn",
    issuer: "LinkedIn Learning · Microsoft",
    completedAt: "2026-08-28",
    durationMinutes: 154,
    skills: ["Microsoft Azure", "Cloud Computing"],
    certificateId: "076b9073ba155aead6499fb42bab73365bd905202fe346a29615ab5f2e748e1a",
    note: {
      de: "Grundlagen von Microsoft Azure und Cloud-Computing.",
      en: "Fundamentals of Microsoft Azure and cloud computing.",
    },
  },

  // ── Daten & KI ────────────────────────────────────────────────────────────
  {
    id: "data-analysis-microsoft",
    group: "data",
    title: "Career Essentials in Data Analysis by Microsoft and LinkedIn",
    issuer: "LinkedIn Learning · Microsoft",
    completedAt: "2026-09-28",
    durationMinutes: 738,
    skills: ["Data Analysis", "Data Visualization", "Data Analytics"],
    certificateId: "2ca3cbf97b5820837b7bcea578e816274c3ca1bd70a5d5e8447b6c31b48790ef",
    note: {
      de: "Zahlen aus dem Betrieb auswerten und in Diagrammen darstellen.",
      en: "Analysing a company's figures and presenting them in charts.",
    },
  },
  {
    id: "data-science-knime",
    group: "data",
    title: "Data Science Professional Certificate by KNIME",
    issuer: "LinkedIn Learning · KNIME",
    completedAt: "2026-09-16",
    durationMinutes: 881,
    skills: ["AI for Business", "Data Science", "Artificial Intelligence (AI)"],
    certificateId: "97a8d55346fc711c5b3c5888ad985b62a1081802ad0e11c8fdf517f61dd0e24d",
    note: {
      de: "Größere Datenmengen mit KNIME aufbereiten, ohne zu programmieren.",
      en: "Preparing larger sets of data with KNIME, without programming.",
    },
  },
  {
    id: "generative-ai-microsoft",
    group: "data",
    title: "Build Your Generative AI Productivity Skills with Microsoft and LinkedIn",
    issuer: "LinkedIn Learning · Microsoft",
    completedAt: "2026-08-28",
    durationMinutes: 339,
    skills: ["AI for Business", "AI Productivity", "Generative AI"],
    certificateId: "b38e4a4843623e7474d286baf88563bf7711f8bac463d9ec7f2c3d98246e5130",
    note: {
      de: "Generative KI im Arbeitsalltag einsetzen.",
      en: "Using generative AI in day-to-day work.",
    },
  },
];

/** The certificates of one group, in catalog order. */
export function credentialsInGroup(group: CredentialGroupId): Credential[] {
  return credentials.filter((entry) => entry.group === group);
}

/*
 * `credentialIssuers()` and `listSentence()` lived here until 2026-09-29: they
 * built the page's framing sentence out of the catalog, so adding a certificate
 * from another provider rewrote it by itself. The sentence was removed on
 * request, and with it the only caller of either. Each card still names its own
 * issuer.
 */

/**
 * The three the "Wieso ich?" section names.
 *
 * Derived from the catalog order rather than listed a second time: a teaser
 * with its own list drifts away from the page it teases the first time
 * somebody reorders one of them.
 */
export function featuredCredentials(): Credential[] {
  return credentials.slice(0, 3);
}

/**
 * The short name a teaser or a card caption uses.
 *
 * The full titles run to nine words ("…Professional Certificate by Microsoft
 * and LinkedIn"); three of those in a column beside a portrait is a wall. The
 * partner is already on the line below, so the trailing boilerplate goes.
 */
export function shortTitle(entry: Credential): string {
  return entry.title
    .replace(/^Career Essentials in /, "")
    .replace(/\s*Professional Certificate\b/, "")
    .replace(/\s*\bby [^,]+$/, "")
    .replace(/\s*with Microsoft and LinkedIn$/, "")
    .replace(/\s*by Microsoft and LinkedIn$/, "")
    .trim();
}

/** "4 Std. 52 Min." / "4 hrs 52 min", from the printed length. */
export function formatDuration(minutes: number, lang: Lang): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const unit = lang === "de" ? { h: "Std.", m: "Min." } : { h: "hrs", m: "min" };
  if (hours === 0) return `${rest} ${unit.m}`;
  if (rest === 0) return `${hours} ${unit.h}`;
  return `${hours} ${unit.h} ${rest} ${unit.m}`;
}

/** The completion date, spelled out in the page's language. */
export function formatCompleted(iso: string, lang: Lang): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(date);
}
