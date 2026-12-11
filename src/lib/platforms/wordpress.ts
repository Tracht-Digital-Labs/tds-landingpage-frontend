import type { PlatformDefinition } from "../platforms";
import { COST, REFERENCES, SOURCE } from "./shared";

/** The WordPress page (`/leistungen/wordpress`). */
export const wordpress: PlatformDefinition = {
  id: "wordpress",
  name: "WordPress",
  kind: "cms",
  slug: "wordpress",
  seoTitle: {
    de: "WordPress: Website, Wartung & Fehlerhilfe | Tracht Digital",
    en: "WordPress: Websites, Maintenance and Fixes | Tracht Digital",
  },
  updatedAt: "2026-12-02",
  wikipedia: {
    de: "https://de.wikipedia.org/wiki/WordPress",
    en: "https://en.wikipedia.org/wiki/WordPress",
  },
  keywords: {
    de: ["Fehler & Wartung", "Relaunch", "Themes", "Umzug"],
    en: ["Errors & maintenance", "Relaunch", "Themes", "Migration"],
  },
  articleSlugs: ["website-fuenf-dinge-die-fehlen", "konzept-vor-umsetzung"],
  sources: [SOURCE.w3techs, SOURCE.childThemes, SOURCE.wpThemes],
  content: {
    de: {
      label: "Webauftritt",
      title: "WordPress-Website erstellen, reparieren und pflegen",
      summary:
        "WordPress-Websites baue ich neu, behebe Fehler, passe Themes an und übernehme Updates und Pflege, mit Sitz in Schwarzenbek bei Hamburg.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg bringe ich WordPress-Websites nach Fehlern wieder zum Laufen, spiele Updates mit vorheriger Sicherung ein, baue neue Seiten und ziehe bestehende um. WordPress läuft laut W3Techs auf *40,3 % aller Websites* (September 2026).",
      situationsTitle: "Wann brauchen Sie Hilfe bei WordPress?",
      situations: [
        "Statt Ihrer Website erscheint eine weiße Seite oder ein kritischer Fehler.",
        "Ihre Updates stehen seit Monaten aus, weil danach etwas kaputtgehen könnte.",
        "Ihre Seite ist veraltet, langsam oder auf dem Handy schwer zu bedienen.",
      ],
      offersTitle: "Was übernehme ich bei WordPress?",
      offers: [
        {
          id: "fehler-beheben",
          title: "Fehler beheben und Wartung",
          text: "Die Ursache wird gefunden, die Seite danach aktuell gehalten.",
          points: [
            "Weiße Seite oder Fehler nach Updates",
            "Updates von WordPress, Themes und Plugins",
            "Sicherung vor jedem Eingriff",
          ],
        },
        {
          id: "relaunch",
          title: "Neue Website oder Relaunch",
          text: "Neubau oder Überarbeitung der Seite, mit klarer Struktur.",
          points: [
            "Seiten und Inhalte ordnen",
            "Für Handy und Bildschirm",
            "Grundlagen für Google",
          ],
        },
        {
          id: "theme",
          title: "Themes und Templates",
          text: "Anpassungen kommen in ein Child-Theme, so bleiben sie bei Updates erhalten.",
          points: [
            "Bestehendes Theme anpassen",
            "Block-Themes und klassische Themes",
            "Eigenes Theme nach eigenem Design",
          ],
        },
        {
          id: "umzug",
          title: "Umzug und Upgrades",
          text: "Umzug der Seite, mit Domain, E-Mail und Weiterleitungen.",
          points: [
            "Vom Baukasten zu WordPress",
            "Umzug zu einem anderen Hoster",
            "Aktuelle PHP-Version",
          ],
        },
      ],
      comparison: {
        title: "Block-Theme oder klassisches Theme?",
        intro:
          "Kurz gesagt: Block-Themes werden direkt im Website-Editor bearbeitet, klassische Themes über PHP-Vorlagen und den Customizer.",
        columns: ["Kriterium", "Block-Theme", "Klassisches Theme"],
        rows: [
          ["Aufbau", "Vorlagen aus Blöcken, Einstellungen in der theme.json", "PHP-Vorlagen, Einstellungen im Customizer"],
          ["Bearbeiten", "Kopf, Fuß und Vorlagen im Website-Editor", "Vieles nur im Code oder in Theme-Optionen"],
          ["Update-sicher anpassen", "Eigene Styles und Vorlagen, bei Bedarf Child-Theme", "Child-Theme"],
          ["Passt, wenn", "Layout und Inhalte selbst angepasst werden sollen", "eine bestehende Seite stabil weiterlaufen soll"],
        ],
      },
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Ihre Seite läuft wieder und bleibt aktuell",
        "Updates mit Sicherung vorher",
        "Eine Seite, die auf dem Handy funktioniert",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Texte, Bilder und Rechtstexte kommen von Ihnen.",
        "Hosting, Domain und Premium-Plugins zahlen Sie direkt an den Anbieter.",
        "Tracht Digital Solutions arbeitet unabhängig und ist nicht mit WordPress.org oder Automattic verbunden.",
      ],
      processTitle: "Wie läuft die Arbeit ab?",
      process: [
        "Sie beschreiben kurz das Problem, ein Link genügt",
        "Prüfung der Seite mit Ursache und Aufwand",
        "Vor jedem Eingriff entsteht eine Sicherung",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      referencesHeadline: REFERENCES.de.headline,
      referencesLabel: REFERENCES.de.label,
      faqTitle: "Häufige Fragen zu WordPress",
      faq: [
        {
          q: "Eine WordPress-Seite zeigt einen kritischen Fehler, was tun?",
          a: "Meist steckt ein Plugin, das Theme oder ein Update dahinter. Die Ursache finde ich und bringe Ihre Seite wieder zum Laufen.",
        },
        {
          q: "Wer übernimmt Updates und Wartung für WordPress?",
          a: "WordPress, Themes und Plugins halte ich aktuell und sichere vorher, nach Bedarf oder als Monatsmodell.",
        },
        {
          q: "Was kostet eine WordPress-Website?",
          a: "Das hängt von Umfang und Funktionen ab. Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
        {
          q: "Lässt sich eine Seite vom Baukasten zu WordPress umziehen?",
          a: "Ja. Ihre Inhalte und Bilder werden übernommen, Weiterleitungen sorgen dafür, dass alte Links funktionieren.",
        },
      ],
      ctaTitle: "Hilfe für Ihre WordPress-Seite anfragen",
      ctaText: "Schreiben Sie kurz, was nicht läuft, und schicken Sie den Link zur Seite mit.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      label: "Web presence",
      title: "Building, fixing and maintaining WordPress websites",
      summary:
        "I build WordPress websites, fix errors, customise themes and take care of updates and upkeep, based in Schwarzenbek near Hamburg.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I get WordPress websites running again after errors, install updates after a backup, build new sites and move existing ones. According to W3Techs, WordPress runs *40.3% of all websites* (September 2026).",
      situationsTitle: "When do you need help with WordPress?",
      situations: [
        "Instead of your website there is a white page or a critical error.",
        "Your updates have been waiting for months because something might break.",
        "Your site is outdated, slow or hard to use on a phone.",
      ],
      offersTitle: "What do I take on for WordPress?",
      offers: [
        {
          id: "fix-errors",
          title: "Fixing errors and maintenance",
          text: "The cause is found, and the site is kept up to date afterwards.",
          points: [
            "White page or errors after updates",
            "Updates of WordPress, themes and plugins",
            "A backup before every change",
          ],
        },
        {
          id: "relaunch",
          title: "New website or relaunch",
          text: "Rebuilding or reworking the site, with a clear structure.",
          points: [
            "Ordering pages and content",
            "Built for phones and screens",
            "Search essentials",
          ],
        },
        {
          id: "theme",
          title: "Themes and templates",
          text: "Customisations go into a child theme, so they survive updates.",
          points: [
            "Customising an existing theme",
            "Block themes and classic themes",
            "A dedicated theme, built to a custom design",
          ],
        },
        {
          id: "migration",
          title: "Migrations and upgrades",
          text: "Moving the site, with domain, email and redirects.",
          points: [
            "From a site builder to WordPress",
            "Moving to another host",
            "A current PHP version",
          ],
        },
      ],
      comparison: {
        title: "Block theme or classic theme?",
        intro:
          "In short: block themes are edited right in the Site Editor, classic themes through PHP templates and the Customizer.",
        columns: ["Criterion", "Block theme", "Classic theme"],
        rows: [
          ["Structure", "Templates made of blocks, settings in theme.json", "PHP templates, settings in the Customizer"],
          ["Editing", "Header, footer and templates in the Site Editor", "Much of it only in code or theme options"],
          ["Update-safe changes", "Custom styles and templates, a child theme if needed", "Child theme"],
          ["Fits if", "layout and content should be adjusted in-house", "an existing site should keep running reliably"],
        ],
      },
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "Your site works again, and stays up to date",
        "Updates with a backup first",
        "A site that works on phones",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Copy, images and legal texts come from you.",
        "You pay hosting, domain and premium plugins to the provider directly.",
        "Tracht Digital Solutions works independently and is not affiliated with WordPress.org or Automattic.",
      ],
      processTitle: "How does the work run?",
      process: [
        "You describe the problem briefly, a link is enough",
        "A review of the site with cause and effort",
        "A backup before every change",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      referencesHeadline: REFERENCES.en.headline,
      referencesLabel: REFERENCES.en.label,
      faqTitle: "Common questions about WordPress",
      faq: [
        {
          q: "A WordPress site shows a critical error, what now?",
          a: "Usually a plugin, the theme or an update is behind it. I find the cause and get your site running again.",
        },
        {
          q: "Who takes care of WordPress updates and maintenance?",
          a: "I keep WordPress, themes and plugins up to date and back up first, as needed or as a monthly arrangement.",
        },
        {
          q: "What does a WordPress website cost?",
          a: "That depends on scope and features. Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment.",
        },
        {
          q: "Can a site move from a site builder to WordPress?",
          a: "Yes. Your content and images are carried over, and redirects keep old links working.",
        },
      ],
      ctaTitle: "Ask for help with your WordPress site",
      ctaText: "Write briefly what is not working and include the link to the site.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
