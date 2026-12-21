/** The three parts' colours, the savings tool's (`sections/TimeSavings.astro`). */
const TONES = ["pink", "gold", "periwinkle"] as const;

/**
 * The stepper's progress row (2026-11-03): one step at a time, so the card
 * never asks everything at once. Earlier steps stay reachable; later ones only
 * once the visitor has been there. Since 2026-12-21 (asked for: like the
 * savings tool) a bar of three parts in the steps' own colours, each filling
 * once its step is reached, with the number (a tick when done) and the title
 * under it.
 */
export default function ContactProgress({
  titles,
  stage,
  reached,
  done,
  label,
  onGo,
}: {
  titles: readonly string[];
  stage: number;
  reached: number;
  done: readonly boolean[];
  /** The list's accessible name, e.g. "Schritt 1 von 3". */
  label: string;
  onGo: (index: number) => void;
}) {
  return (
    <ol className="contact-progress" aria-label={label}>
      {titles.map((title, index) => (
        <li
          key={title}
          className="contact-progress__item"
          data-tone={TONES[index % TONES.length]}
          data-state={index === stage ? "current" : done[index] ? "done" : undefined}
          data-filled={index <= stage || done[index] ? "" : undefined}
        >
          <button
            type="button"
            className="contact-progress__button"
            disabled={index > reached}
            aria-current={index === stage ? "step" : undefined}
            onClick={() => onGo(index)}
          >
            <span className="contact-progress__bar" aria-hidden="true" />
            <span className="contact-progress__num" aria-hidden="true">
              {done[index] && index !== stage ? "✓" : index + 1}
            </span>
            <span className="contact-progress__title">{title}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
