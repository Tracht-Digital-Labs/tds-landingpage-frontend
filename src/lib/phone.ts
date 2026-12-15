/** A `tel:` href from a displayed number: the dialer wants it without spaces. */
export function telHref(number: string): string {
  return `tel:${number.replace(/\s+/g, "")}`;
}
