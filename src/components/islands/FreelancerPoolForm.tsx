import { useState, type ReactNode } from "react";
import { runtimeSetting } from "@tracht-digital-labs/tds-shared/api";
import { LIMITS, isWebLink, type NetworkCopy, type WorkMode } from "~/lib/freelancerNetwork";

type Lang = "de" | "en";
type ErrorKey = keyof NetworkCopy["errors"];
type State = "idle" | "submitting" | "success";

const DEFAULT_API_BASE = "https://api.tracht-digital.de";
const WORK_MODES: WorkMode[] = ["remote", "onsite", "both"];

/**
 * The freelancer network sign-up. Posts JSON to `POST /freelancer-pool` on
 * the API host (CORS, like the contact form). The client checks the same rules
 * as the API so a typo is caught before the round trip; the API stays the
 * authority and answers with the first invalid field.
 */
export default function FreelancerPoolForm({ lang, copy }: { lang: Lang; copy: NetworkCopy }) {
  const t = copy.form;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [workMode, setWorkMode] = useState<WorkMode | "">("");
  const [skills, setSkills] = useState("");
  const [links, setLinks] = useState<string[]>([""]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<ErrorKey | null>(null);
  const [state, setState] = useState<State>("idle");

  const filledLinks = links.map((l) => l.trim()).filter(Boolean);

  const firstProblem = (): ErrorKey | null => {
    if (name.trim().length < 2) return "name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "email";
    if (skills.trim().length < 2) return "skills";
    if (filledLinks.some((l) => !isWebLink(l))) return "links";
    if (!consent) return "consent";
    return null;
  };

  const submit = async (event: { preventDefault(): void }) => {
    event.preventDefault();
    const problem = firstProblem();
    setError(problem);
    if (problem) {
      document.getElementById(`pool-${problem}`)?.focus();
      return;
    }
    setState("submitting");
    try {
      const base = (await runtimeSetting("apiBase", DEFAULT_API_BASE)).replace(/\/+$/, "");
      const res = await fetch(`${base}/freelancer-pool`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          location: location.trim(),
          work_mode: workMode,
          skills: skills.trim(),
          links: filledLinks,
          message: message.trim(),
          lang,
          consent: true,
          website,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (res.ok) {
        setState("success");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { field?: string };
      setError(res.status === 429 ? "rate" : isErrorKey(copy, body.field) ? body.field : "network");
    } catch {
      setError("network");
    }
    setState("idle");
  };

  if (state === "success") {
    return (
      <div className="pool-success" role="status">
        <p className="pool-success__title">{copy.success.title}</p>
        <p>{copy.success.text}</p>
      </div>
    );
  }

  const invalid = (key: ErrorKey) =>
    error === key ? { "aria-invalid": true as const, "aria-describedby": "pool-error" } : {};

  return (
    <form className="pool-form" noValidate onSubmit={(e) => void submit(e)}>
      <div className="pool-form__pair">
        <Field id="pool-name" label={t.name}>
          <input id="pool-name" className="field-boxed" autoComplete="name" required value={name}
            onChange={(e) => setName(e.target.value)} {...invalid("name")} />
        </Field>
        <Field id="pool-email" label={t.email}>
          <input id="pool-email" className="field-boxed" type="email" autoComplete="email" required value={email}
            onChange={(e) => setEmail(e.target.value)} {...invalid("email")} />
        </Field>
      </div>

      <Field id="pool-skills" label={t.skills} hint={t.skillsHint}>
        <textarea id="pool-skills" className="field-boxed" rows={3} required maxLength={LIMITS.skills} value={skills}
          onChange={(e) => setSkills(e.target.value)} aria-describedby="pool-skills-hint" {...invalid("skills")} />
      </Field>

      <fieldset className="pool-form__links">
        <legend>
          {t.links} <span className="pool-form__optional">({t.optional})</span>
        </legend>
        <p id="pool-links-hint" className="pool-form__hint">{t.linksHint}</p>
        {links.map((value, index) => (
          <div className="pool-form__link" key={index}>
            <input
              id={index === 0 ? "pool-links" : undefined}
              className="field-boxed"
              type="url"
              inputMode="url"
              placeholder="https://www.linkedin.com/in/…"
              aria-label={`${t.links} ${index + 1}`}
              aria-describedby="pool-links-hint"
              value={value}
              onChange={(e) => setLinks(links.map((l, i) => (i === index ? e.target.value : l)))}
              {...invalid("links")}
            />
            {links.length > 1 ? (
              <button type="button" className="btn btn-ghost"
                onClick={() => setLinks(links.filter((_, i) => i !== index))}>
                {t.removeLink}
              </button>
            ) : null}
          </div>
        ))}
        {links.length < LIMITS.links ? (
          <button type="button" className="btn btn-ghost pool-form__add" onClick={() => setLinks([...links, ""])}>
            {t.addLink}
          </button>
        ) : null}
      </fieldset>

      <div className="pool-form__pair">
        <Field id="pool-location" label={t.location} optional={t.optional}>
          <input id="pool-location" className="field-boxed" autoComplete="address-level2" placeholder={t.locationHint}
            value={location} onChange={(e) => setLocation(e.target.value)} />
        </Field>
        <Field id="pool-work_mode" label={t.workMode} optional={t.optional}>
          <select id="pool-work_mode" className="field-boxed" value={workMode}
            onChange={(e) => setWorkMode(e.target.value as WorkMode | "")} {...invalid("work_mode")}>
            <option value="">–</option>
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>{t.workModes[mode]}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="pool-form__pair">
        <Field id="pool-phone" label={t.phone} optional={t.optional}>
          <input id="pool-phone" className="field-boxed" type="tel" autoComplete="tel" value={phone}
            onChange={(e) => setPhone(e.target.value)} {...invalid("phone")} />
        </Field>
      </div>

      <Field id="pool-message" label={t.message} optional={t.optional}>
        <textarea id="pool-message" className="field-boxed" rows={4} maxLength={LIMITS.message} value={message}
          onChange={(e) => setMessage(e.target.value)} />
      </Field>

      {/* Honeypot: invisible to people, filled by bots; the API drops such sign-ups. */}
      <div className="pool-form__trap" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <label className="pool-form__consent">
        <input id="pool-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
          {...invalid("consent")} />
        <span>
          {t.consent}{" "}
          <a href="/legal/datenschutz#freelancer-netzwerk">{t.consentLink}</a>
        </span>
      </label>

      {error ? (
        <p id="pool-error" className="pool-form__error" role="alert">
          {copy.errors[error]}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={state === "submitting"}>
        {state === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: string;
  children: ReactNode;
}) {
  return (
    <div className="tds-field-row">
      <label htmlFor={id}>
        {label}
        {optional ? <span className="pool-form__optional"> ({optional})</span> : null}
      </label>
      {children}
      {hint ? <p id={`${id}-hint`} className="pool-form__hint">{hint}</p> : null}
    </div>
  );
}

function isErrorKey(copy: NetworkCopy, field: string | undefined): field is ErrorKey {
  return field !== undefined && field in copy.errors;
}
