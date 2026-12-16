/**
 * The freelancer network (2026-12-16, Julian's request): freelance developers
 * sign up for a possible collaboration on orders that need more than one
 * person. The form posts to `POST /freelancer-pool` (tds-ext-freelancer-pool);
 * the entries are a list in the panel, nothing is public.
 *
 * All words for the page and the form live here. The consent text carries a
 * date, stored with every entry server-side (`PoolEntry::CONSENT_VERSION`):
 * change both together.
 */
import type { Lang } from "./i18n";

export const NETWORK_SLUG = { de: "/freelancer-netzwerk", en: "/en/freelancer-network" } as const;
export const NETWORK_UPDATED_AT = "2026-12-16";
export const CONSENT_VERSION = "2026-12-16";

export const networkHref = (lang: Lang): string => NETWORK_SLUG[lang];

/** Field limits, mirrored from the API so the form can say so before sending. */
export const LIMITS = { links: 5, skills: 1000, message: 3000 } as const;

export type WorkMode = "remote" | "onsite" | "both";

export interface NetworkCopy {
  seoTitle: string;
  breadcrumb: string;
  backLabel: string;
  headline: string;
  headlineAccent: string;
  answer: string;
  stepsTitle: string;
  steps: string[];
  formTitle: string;
  formNote: string;
  jumpLabel: string;
  form: {
    contactLegend: string;
    profileLegend: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    locationHint: string;
    workMode: string;
    workModes: Record<WorkMode, string>;
    skills: string;
    skillsHint: string;
    links: string;
    linksHint: string;
    addLink: string;
    removeLink: string;
    message: string;
    optional: string;
    consent: string;
    consentLink: string;
    submit: string;
    submitting: string;
  };
  errors: Record<"name" | "email" | "skills" | "links" | "phone" | "consent" | "work_mode" | "rate" | "network", string>;
  success: { title: string; text: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
}

const copy: Record<Lang, NetworkCopy> = {
  de: {
    seoTitle: "Freelancer-Netzwerk für Entwickler | Tracht Digital",
    breadcrumb: "Freelancer-Netzwerk",
    backLabel: "Zur Startseite",
    headline: "Als Freelancer",
    headlineAccent: "ins Netzwerk eintragen",
    answer:
      "Im Freelancer-Netzwerk von Tracht Digital Solutions tragen sich freiberufliche Entwicklerinnen und Entwickler ein, mit denen ich bei größeren Aufträgen zusammenarbeiten möchte. Braucht ein Projekt mehr als eine Person, frage ich passende Einträge direkt an. Die Eintragung ist unverbindlich und lässt sich jederzeit löschen.",
    stepsTitle: "Wie läuft die Eintragung ab?",
    steps: [
      "Sie füllen das Formular aus: Schwerpunkte, Arbeitsweise und Links zu Ihren Profilen, etwa LinkedIn, Xing oder GitHub.",
      "Ihr Eintrag landet in meiner Liste. Sie erhalten weder Werbung noch einen Newsletter.",
      "Passt ein Auftrag zu Ihren Schwerpunkten, melde ich mich mit den Eckdaten. Ob Sie mitmachen, entscheiden Sie dann.",
    ],
    formTitle: "Eintragen",
    formNote: "Pflicht sind nur Name, E-Mail und Schwerpunkte. Alles andere hilft bei der Auswahl, wenn ein Auftrag ansteht.",
    jumpLabel: "Zum Formular",
    form: {
      contactLegend: "Kontakt",
      profileLegend: "Profil",
      name: "Name",
      email: "E-Mail",
      phone: "Telefon",
      location: "Ort",
      locationHint: "Stadt oder Region",
      workMode: "Arbeitsweise",
      workModes: { remote: "Remote", onsite: "Vor Ort", both: "Remote und vor Ort" },
      skills: "Schwerpunkte und Technik",
      skillsHint: "Zum Beispiel: React, TypeScript, PHP, Shopware, DevOps",
      links: "Profil-Links",
      linksHint: "LinkedIn, Xing, GitHub oder eigene Website, bis zu fünf Links. https:// wird ergänzt.",
      addLink: "Weiteren Link hinzufügen",
      removeLink: "Link entfernen",
      message: "Nachricht",
      optional: "optional",
      consent:
        "Mit dem Absenden willige ich ein, dass Tracht Digital Solutions meine Angaben speichert, um mich für eine mögliche Zusammenarbeit anzufragen. Widerrufen kann ich jederzeit per E-Mail; dann wird mein Eintrag gelöscht.",
      consentLink: "Datenschutzerklärung",
      submit: "Eintragen",
      submitting: "Wird gesendet …",
    },
    errors: {
      name: "Bitte geben Sie Ihren Namen an.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
      skills: "Bitte nennen Sie Ihre Schwerpunkte.",
      links: "Bitte prüfen Sie die Links, zum Beispiel linkedin.com/in/ihr-name.",
      phone: "Die Telefonnummer enthält Zeichen, die keine Nummer ergeben.",
      consent: "Bitte bestätigen Sie die Einwilligung.",
      work_mode: "Bitte wählen Sie eine Arbeitsweise aus der Liste.",
      rate: "Von diesem Anschluss kamen gerade mehrere Eintragungen. Bitte versuchen Sie es später noch einmal.",
      network: "Die Eintragung konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal.",
    },
    success: {
      title: "Danke, Sie sind eingetragen.",
      text: "Passt ein Auftrag zu Ihren Schwerpunkten, melde ich mich per E-Mail. Zum Löschen Ihres Eintrags genügt eine kurze Nachricht.",
    },
    faqTitle: "Fragen zum Freelancer-Netzwerk",
    faq: [
      {
        q: "Was kostet die Eintragung?",
        a: "Nichts. Die Eintragung ist unverbindlich und verpflichtet weder Sie noch mich zu einem Auftrag.",
      },
      {
        q: "Um welche Projekte geht es?",
        a: "Um Websites, Webshops, Kundenportale und eigene Software für kleine und mittlere Betriebe. Angefragt wird, wenn ein Auftrag mehr als eine Person braucht oder Wissen, das Ihr Eintrag mitbringt.",
      },
      {
        q: "Muss ich in der Nähe von Hamburg arbeiten?",
        a: "Nein. Projekte laufen auch remote. Ob Sie vor Ort arbeiten möchten, geben Sie im Formular an.",
      },
      {
        q: "Wie lösche ich meinen Eintrag?",
        a: "Eine kurze E-Mail an kontakt@tracht-digital.de genügt. Der Eintrag wird dann vollständig gelöscht.",
      },
    ],
  },
  en: {
    seoTitle: "Freelancer Network for Developers | Tracht Digital",
    breadcrumb: "Freelancer network",
    backLabel: "Back to the home page",
    headline: "Join the network",
    headlineAccent: "as a freelancer",
    answer:
      "Freelance developers join the Tracht Digital Solutions freelancer network so I can work with them on larger orders. When a project needs more than one person, I contact matching entries directly. Joining is non-binding and your entry can be deleted at any time.",
    stepsTitle: "How does joining work?",
    steps: [
      "You fill in the form: your focus, how you work and links to your profiles, such as LinkedIn, Xing or GitHub.",
      "Your entry goes onto my list. You receive no advertising and no newsletter.",
      "When an order matches your focus, I get in touch with the key facts. You then decide whether to join.",
    ],
    formTitle: "Join",
    formNote: "Only name, email and focus are required. Everything else helps with the choice when an order comes up.",
    jumpLabel: "Go to the form",
    form: {
      contactLegend: "Contact",
      profileLegend: "Profile",
      name: "Name",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationHint: "City or region",
      workMode: "Way of working",
      workModes: { remote: "Remote", onsite: "On site", both: "Remote and on site" },
      skills: "Focus and technology",
      skillsHint: "For example: React, TypeScript, PHP, Shopware, DevOps",
      links: "Profile links",
      linksHint: "LinkedIn, Xing, GitHub or your own website, up to five links. https:// is added for you.",
      addLink: "Add another link",
      removeLink: "Remove link",
      message: "Message",
      optional: "optional",
      consent:
        "By submitting, I agree that Tracht Digital Solutions stores my details in order to contact me about a possible collaboration. I can withdraw this at any time by email; my entry is then deleted.",
      consentLink: "Privacy policy",
      submit: "Join",
      submitting: "Sending …",
    },
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      skills: "Please describe your focus.",
      links: "Please check the links, for example linkedin.com/in/your-name.",
      phone: "The phone number contains characters that are not part of a number.",
      consent: "Please confirm your consent.",
      work_mode: "Please choose a way of working from the list.",
      rate: "Several sign-ups just came from this connection. Please try again later.",
      network: "The sign-up could not be sent. Please try again.",
    },
    success: {
      title: "Thank you, you are on the list.",
      text: "When an order matches your focus, I will get in touch by email. A short message is enough to delete your entry.",
    },
    faqTitle: "Questions about the freelancer network",
    faq: [
      {
        q: "What does joining cost?",
        a: "Nothing. Joining is non-binding and commits neither you nor me to an order.",
      },
      {
        q: "What kind of projects are these?",
        a: "Websites, online shops, customer portals and custom software for small and medium-sized businesses. I get in touch when an order needs more than one person or knowledge your entry brings.",
      },
      {
        q: "Do I have to work near Hamburg?",
        a: "No. Projects also run remotely. You state in the form whether you would like to work on site.",
      },
      {
        q: "How do I delete my entry?",
        a: "A short email to kontakt@tracht-digital.de is enough. The entry is then deleted completely.",
      },
    ],
  },
};

export const getNetworkCopy = (lang: Lang): NetworkCopy => copy[lang];

/**
 * A profile link as typed, made absolute: `linkedin.com/in/x` becomes
 * `https://linkedin.com/in/x`. Anything with another scheme stays as it is,
 * so {@link isWebLink} can refuse it.
 */
export function normalizeLink(value: string): string {
  const trimmed = value.trim();
  // A scheme is letters and a colon NOT followed by a digit: `host:8080` is a port.
  if (trimmed === "" || /^[a-z][a-z0-9+.-]*:(?!\d)/i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, "")}`;
}

/** Only absolute http(s) links, the same rule the API applies. */
export function isWebLink(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname !== "";
  } catch {
    return false;
  }
}
