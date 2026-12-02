import { translations } from "@tracht-digital-labs/tds-shared/i18n";
import type { Lang } from "./i18n";

/**
 * The contact form's words, for this site.
 *
 * Labels, placeholders and the consent sentence come from tds-shared, like
 * before. The sentences that address the visitor are this site's own: since
 * 2026-12-02 they say "Sie" in this site's wording ("Bitte geben Sie Ihren
 * Namen an."), and the form's own fields (reason, hint, steps) are not in the
 * shared bundle at all.
 *
 * **Runtime import allowed:** the island bundles this, and it already bundled
 * the translations it reads.
 */
/** The shared bundle's shape with its literal types widened to `string`. */
type Words<T> = { [K in keyof T]: string };

export interface ContactFormCopy {
  form: Words<(typeof translations)["de"]["contact"]["form"]>;
  errors: Words<(typeof translations)["de"]["errors"]>;
  /** Shown above the email address when sending failed. */
  failure: string;
  email: string;
  /**
   * The reason dropdown. `reasonEmpty` is its first option — a prompt, not a
   * value: picking nothing sends no subject at all, which is a legitimate
   * answer for someone whose request fits none of the entries.
   */
  reasonLabel: string;
  reasonEmpty: string;
  /**
   * The line under the message field that says what belongs in it.
   *
   * Its own field rather than the shared `messagePlaceholder`: a placeholder
   * disappears the moment someone starts typing, which is exactly when they
   * still need to know what to write. Every other site keeps the shared
   * placeholder untouched.
   */
  messageHint: string;
  /**
   * The emergency checkbox (2026-10-11). Ticked, the request is sent with
   * `urgentSubject` in front of its subject, so it arrives marked in the
   * panel without a new field in tds-shared's `ContactSchema`.
   */
  urgentLabel: string;
  urgentSubject: string;
  /** The stepper (2026-11-03): one title per step, in order. */
  steps: [string, string, string];
  stepper: {
    next: string;
    back: string;
    /** The progress list's accessible name. */
    progress: (step: number, total: number) => string;
    /** The heading over the earlier steps' answers on the last step. */
    summary: string;
    edit: string;
  };
}

export function contactFormCopy(lang: Lang): ContactFormCopy {
  const t = translations[lang];
  if (lang === "en") {
    return {
      form: t.contact.form,
      errors: t.errors,
      failure: "Your message could not be sent just now. Please try again later or send an email directly: ",
      email: t.contact.info.email,
      reasonLabel: "What is it about for you?",
      reasonEmpty: "Please choose",
      messageHint:
        "Two or three sentences are enough: what is not working, since when, and the address of your site.",
      urgentLabel: "Emergency",
      urgentSubject: "Emergency",
      steps: ["Contact details", "Your request", "Message"],
      stepper: {
        next: "Next",
        back: "Back",
        progress: (step, total) => `Step ${step} of ${total}`,
        summary: "Details so far",
        edit: "Change",
      },
    };
  }
  return {
    form: {
      ...t.contact.form,
      successMessage: "Vielen Dank für Ihre Nachricht. Sie erhalten in der Regel innerhalb von 24 Stunden eine Antwort.",
      errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es noch einmal.",
    },
    reasonLabel: "Worum geht es Ihnen?",
    reasonEmpty: "Bitte auswählen",
    messageHint:
      "Zwei, drei Sätze genügen: was nicht funktioniert, seit wann, und die Adresse Ihrer Seite.",
    urgentLabel: "Notfall",
    urgentSubject: "Notfall",
    steps: ["Kontaktdaten", "Anliegen", "Nachricht"],
    stepper: {
      next: "Weiter",
      back: "Zurück",
      progress: (step, total) => `Schritt ${step} von ${total}`,
      summary: "Bisherige Angaben",
      edit: "Ändern",
    },
    errors: {
      ...t.errors,
      name: "Bitte geben Sie Ihren Namen an.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
      message: "Mindestens 20 Zeichen, bitte.",
      consent: "Bitte bestätigen Sie die Einwilligung.",
    },
    failure:
      "Ihre Nachricht konnte gerade nicht gesendet werden. Bitte versuchen Sie es später noch einmal oder schreiben Sie direkt per E-Mail: ",
    email: t.contact.info.email,
  };
}
