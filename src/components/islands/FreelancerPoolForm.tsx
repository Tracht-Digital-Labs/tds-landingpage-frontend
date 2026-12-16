import { useState, type ReactNode } from "react";
import { runtimeSetting } from "@tracht-digital-labs/tds-shared/api";
import { LIMITS, isWebLink, normalizeLink, type NetworkCopy, type WorkMode } from "~/lib/freelancerNetwork";

type Lang = "de" | "en";
type ErrorKey = keyof NetworkCopy["errors"];
type FieldKey = "name" | "email" | "skills" | "links" | "phone" | "work_mode" | "consent";
type State = "idle" | "submitting" | "success";

const DEFAULT_API_BASE = "https://api.tracht-digital.de";
const WORK_MODES: WorkMode[] = ["remote", "onsite", "both"];
const FIELD_ORDER: FieldKey[] = ["name", "email", "phone", "skills", "work_mode", "links", "consent"];
const PHONE = /^[0-9+()/ .-]{5,50}$/;

const isField = (key: string | null): key is FieldKey => FIELD_ORDER.includes(key as FieldKey);
/** The control a field error belongs to, for focus. */
const controlId = (field: FieldKey) => (field === "links" ? "pool-links-0" : `pool-${field}`);
const errorId = (field: FieldKey) => `pool-${field}-error`;

/**
 * The freelancer network sign-up. Posts JSON to `POST /freelancer-pool` on
 * the API host (CORS, like the contact form). The client checks the same rules
 * as the API, shows every problem at its field and moves focus to the first;
 * the API stays the authority and answers with the first invalid field.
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
  const [tried, setTried] = useState(false);
  const [serverError, setServerError] = useState<ErrorKey | null>(null);
  const [state, setState] = useState<State>("idle");

  const filledLinks = links.map(normalizeLink).filter(Boolean);

  const problems = (): FieldKey[] => {
    const out: FieldKey[] = [];
    if (name.trim().length < 2) out.push("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) out.push("email");
    if (phone.trim() !== "" && !PHONE.test(phone.trim())) out.push("phone");
    if (skills.trim().length < 2) out.push("skills");
    if (filledLinks.some((l) => !isWebLink(l))) out.push("links");
    if (!consent) out.push("consent");
    return out;
  };

  // Errors show once a submit was tried, and from then on follow the input.
  const shown = new Set<FieldKey>(tried ? problems() : []);
  if (isField(serverError)) shown.add(serverError);
  const generalError = serverError && !isField(serverError) ? serverError : null;

  const a11y = (field: FieldKey) =>
    shown.has(field) ? { "aria-invalid": true as const, "aria-describedby": errorId(field) } : {};
  const error = (field: FieldKey) => (shown.has(field) ? copy.errors[field] : null);
  const clearServer = (field: FieldKey) => {
    if (serverError === field) setServerError(null);
  };

  const submit = async (event: { preventDefault(): void }) => {
    event.preventDefault();
    setTried(true);
    setServerError(null);
    const found = problems();
    if (found.length > 0) {
      document.getElementById(controlId(FIELD_ORDER.find((f) => found.includes(f))!))?.focus();
      return;
    }
    setLinks(links.map(normalizeLink));
    setState("submitting");
    let failure: ErrorKey = "network";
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
      if (res.status === 429) failure = "rate";
      else if (body.field && body.field in copy.errors) failure = body.field as ErrorKey;
    } catch {
      // Unreachable or timed out: the general error beside the button.
    }
    setServerError(failure);
    setState("idle");
    if (isField(failure)) document.getElementById(controlId(failure))?.focus();
  };

  if (state === "success") {
    return (
      <div className="pool-success" role="status">
        <p className="pool-success__title">{copy.success.title}</p>
        <p>{copy.success.text}</p>
      </div>
    );
  }

  return (
    <form className="pool-form" noValidate onSubmit={(e) => void submit(e)}>
      <fieldset className="pool-form__group">
        <legend className="pool-form__legend">{t.contactLegend}</legend>
        <div className="pool-form__pair">
          <Field id="pool-name" label={t.name} error={error("name")}>
            <input id="pool-name" className="field-boxed" autoComplete="name" aria-required="true"
              enterKeyHint="next" value={name} {...a11y("name")}
              onChange={(e) => { setName(e.target.value); clearServer("name"); }} />
          </Field>
          <Field id="pool-email" label={t.email} error={error("email")}>
            <input id="pool-email" className="field-boxed" type="email" inputMode="email" autoComplete="email"
              spellCheck={false} aria-required="true" enterKeyHint="next" value={email} {...a11y("email")}
              onChange={(e) => { setEmail(e.target.value); clearServer("email"); }} />
          </Field>
          <Field id="pool-phone" label={t.phone} optional={t.optional} error={error("phone")}>
            <input id="pool-phone" className="field-boxed" type="tel" inputMode="tel" autoComplete="tel"
              enterKeyHint="next" value={phone} {...a11y("phone")}
              onChange={(e) => { setPhone(e.target.value); clearServer("phone"); }} />
          </Field>
          <Field id="pool-location" label={t.location} optional={t.optional}>
            <input id="pool-location" className="field-boxed" autoComplete="address-level2"
              placeholder={t.locationHint} enterKeyHint="next" value={location}
              onChange={(e) => setLocation(e.target.value)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="pool-form__group">
        <legend className="pool-form__legend">{t.profileLegend}</legend>

        <Field id="pool-skills" label={t.skills} hint={t.skillsHint} error={error("skills")}>
          <textarea id="pool-skills" className="field-boxed" rows={3} aria-required="true"
            maxLength={LIMITS.skills} value={skills}
            {...(shown.has("skills") ? a11y("skills") : { "aria-describedby": "pool-skills-hint" })}
            onChange={(e) => { setSkills(e.target.value); clearServer("skills"); }} />
        </Field>

        <div className="pool-form__row">
          <span id="pool-work_mode-label" className="pool-form__label">
            {t.workMode} <span className="pool-form__optional">({t.optional})</span>
          </span>
          <div className="pool-choices" role="radiogroup" aria-labelledby="pool-work_mode-label" {...a11y("work_mode")}>
            {WORK_MODES.map((mode, index) => (
              <label key={mode} className="pool-choice">
                <input type="radio" name="work_mode" value={mode} checked={workMode === mode}
                  id={index === 0 ? "pool-work_mode" : undefined}
                  onChange={() => { setWorkMode(mode); clearServer("work_mode"); }} />
                <span>{t.workModes[mode]}</span>
              </label>
            ))}
          </div>
          <FieldError field="work_mode" text={error("work_mode")} />
        </div>

        <div className="pool-form__row">
          <span id="pool-links-label" className="pool-form__label">
            {t.links} <span className="pool-form__optional">({t.optional})</span>
          </span>
          <p id="pool-links-hint" className="pool-form__hint">{t.linksHint}</p>
          <ul className="pool-links" aria-labelledby="pool-links-label">
            {links.map((value, index) => (
              <li className="pool-links__item" key={index}>
                <input
                  id={`pool-links-${index}`}
                  className="field-boxed"
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  spellCheck={false}
                  placeholder={index === 0 ? "linkedin.com/in/…" : "github.com/…"}
                  aria-label={`${t.links} ${index + 1}`}
                  value={value}
                  {...(shown.has("links") ? a11y("links") : { "aria-describedby": "pool-links-hint" })}
                  onChange={(e) => {
                    setLinks(links.map((l, i) => (i === index ? e.target.value : l)));
                    clearServer("links");
                  }}
                  onBlur={() => setLinks(links.map((l, i) => (i === index ? normalizeLink(l) : l)))}
                />
                {links.length > 1 ? (
                  <button type="button" className="pool-links__remove" aria-label={`${t.removeLink} ${index + 1}`}
                    onClick={() => setLinks(links.filter((_, i) => i !== index))}>
                    <span aria-hidden="true">×</span>
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
          {links.length < LIMITS.links ? (
            <button type="button" className="pool-links__add"
              onClick={() => {
                const next = links.length;
                setLinks([...links, ""]);
                requestAnimationFrame(() => document.getElementById(`pool-links-${next}`)?.focus());
              }}>
              <span aria-hidden="true">+</span> {t.addLink}
            </button>
          ) : null}
          <FieldError field="links" text={error("links")} />
        </div>

        <Field id="pool-message" label={t.message} optional={t.optional}>
          <textarea id="pool-message" className="field-boxed" rows={4} maxLength={LIMITS.message} value={message}
            onChange={(e) => setMessage(e.target.value)} />
        </Field>
      </fieldset>

      {/* Honeypot: invisible to people, filled by bots; the API drops such sign-ups. */}
      <div className="pool-form__trap" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <div className="pool-form__row">
        <label className="pool-form__consent">
          <input id="pool-consent" type="checkbox" checked={consent} aria-required="true" {...a11y("consent")}
            onChange={(e) => setConsent(e.target.checked)} />
          <span>
            {t.consent}{" "}
            <a href="/legal/datenschutz#freelancer-netzwerk">{t.consentLink}</a>
          </span>
        </label>
        <FieldError field="consent" text={error("consent")} />
      </div>

      <div className="pool-form__actions">
        <button type="submit" className="btn btn-primary" disabled={state === "submitting"}>
          {state === "submitting" ? t.submitting : t.submit}
        </button>
        {generalError ? (
          <p className="pool-form__error" role="alert">{copy.errors[generalError]}</p>
        ) : null}
      </div>
    </form>
  );
}

function FieldError({ field, text }: { field: FieldKey; text: string | null }) {
  return text ? (
    <p id={errorId(field)} className="pool-form__error">
      {text}
    </p>
  ) : null;
}

function Field({
  id,
  label,
  hint,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: string;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div className="tds-field-row pool-form__row">
      <label htmlFor={id}>
        {label}
        {optional ? <span className="pool-form__optional"> ({optional})</span> : null}
      </label>
      {children}
      {hint ? <p id={`${id}-hint`} className="pool-form__hint">{hint}</p> : null}
      <FieldError field={id.replace(/^pool-/, "") as FieldKey} text={error ?? null} />
    </div>
  );
}
