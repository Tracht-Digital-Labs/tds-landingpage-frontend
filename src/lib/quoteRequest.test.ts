import { describe, expect, it } from "vitest";
import { readQuoteRequest, readQuoteSource } from "./quoteRequest";

describe("readQuoteRequest", () => {
  it("reads the draft and keeps its line breaks", () => {
    expect(readQuoteRequest("?anfrage=Guten%20Tag%0AOnepager")).toBe("Guten Tag\nOnepager");
  });

  it("is null without a usable text", () => {
    expect(readQuoteRequest("")).toBeNull();
    expect(readQuoteRequest("?anfrage=%20%20")).toBeNull();
  });

  it("knows a freelance request by its source and ignores unknown ones (2026-12-03)", () => {
    expect(readQuoteSource("?anfrage=x&anlass=freelance")).toBe("freelance");
    expect(readQuoteSource("?anlass=shop")).toBeNull();
    expect(readQuoteSource("")).toBeNull();
  });

  it("drops control characters and caps the length", () => {
    expect(readQuoteRequest("?anfrage=a%00b")).toBe("ab");
    expect(readQuoteRequest(`?anfrage=${"x".repeat(3000)}`)).toHaveLength(2000);
  });
});
