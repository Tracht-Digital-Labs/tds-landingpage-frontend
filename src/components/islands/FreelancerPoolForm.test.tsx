// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetRuntimeConfig } from "@tracht-digital-labs/tds-shared/api";
import { getNetworkCopy } from "~/lib/freelancerNetwork";
import FreelancerPoolForm from "./FreelancerPoolForm";

/** The freelancer network sign-up: what it checks, what it posts, what it says. */

const copy = getNetworkCopy("de");
let posted: Record<string, unknown>[];

function endpoint(status: number | null = 201, body: unknown = { ok: true }) {
  posted = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      if (!String(input).endsWith("/freelancer-pool")) return new Response("{}", { status: 404 });
      posted.push(JSON.parse(String(init?.body)));
      if (status === null) throw new TypeError("Failed to fetch");
      return new Response(JSON.stringify(body), { status });
    }),
  );
}

const el = (id: string) => document.getElementById(id) as HTMLInputElement;
const type = (id: string, value: string) => fireEvent.change(el(id), { target: { value } });
const errorOf = (field: string) => document.getElementById(`pool-${field}-error`)?.textContent ?? null;

function fillRequired() {
  type("pool-name", "Erika Muster");
  type("pool-email", "erika@example.org");
  type("pool-skills", "React, TypeScript");
}

const consent = () => fireEvent.click(el("pool-consent"));
const submit = () => fireEvent.click(screen.getByRole("button", { name: copy.form.submit }));

beforeEach(() => {
  resetRuntimeConfig();
  render(<FreelancerPoolForm lang="de" copy={copy} />);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("FreelancerPoolForm", () => {
  it("shows every problem at its field, focuses the first and sends nothing", () => {
    endpoint();
    submit();
    expect(errorOf("name")).toBe(copy.errors.name);
    expect(errorOf("email")).toBe(copy.errors.email);
    expect(errorOf("skills")).toBe(copy.errors.skills);
    expect(errorOf("consent")).toBe(copy.errors.consent);
    expect(document.activeElement).toBe(el("pool-name"));
    expect(el("pool-name").getAttribute("aria-describedby")).toBe("pool-name-error");
    expect(posted).toHaveLength(0);
  });

  it("clears an error as soon as the field is fixed", () => {
    endpoint();
    submit();
    type("pool-name", "Erika Muster");
    expect(errorOf("name")).toBeNull();
    expect(errorOf("email")).toBe(copy.errors.email);
  });

  it("completes a link typed without https:// and refuses another scheme", () => {
    endpoint();
    type("pool-links-0", "linkedin.com/in/erika");
    fireEvent.blur(el("pool-links-0"));
    expect(el("pool-links-0").value).toBe("https://linkedin.com/in/erika");

    fillRequired();
    type("pool-links-0", "javascript:alert(1)");
    consent();
    submit();
    expect(errorOf("links")).toBe(copy.errors.links);
    expect(posted).toHaveLength(0);
  });

  it("posts the sign-up with consent, the language, the way of working and only filled links", async () => {
    endpoint();
    fillRequired();
    type("pool-links-0", "www.linkedin.com/in/erika");
    fireEvent.click(screen.getByRole("button", { name: new RegExp(copy.form.addLink) }));
    fireEvent.click(screen.getByRole("radio", { name: copy.form.workModes.remote }));
    consent();
    submit();
    expect(await screen.findByText(copy.success.title)).toBeTruthy();
    expect(posted[0]).toMatchObject({
      name: "Erika Muster",
      email: "erika@example.org",
      skills: "React, TypeScript",
      work_mode: "remote",
      links: ["https://www.linkedin.com/in/erika"],
      lang: "de",
      consent: true,
      website: "",
    });
  });

  it("shows the API's field error at that field", async () => {
    endpoint(422, { error: "Invalid sign-up", field: "phone" });
    fillRequired();
    consent();
    submit();
    await waitFor(() => expect(errorOf("phone")).toBe(copy.errors.phone));
    expect(document.activeElement).toBe(el("pool-phone"));
  });

  it("explains the rate limit and a failed connection", async () => {
    endpoint(429, { error: "Too many requests" });
    fillRequired();
    consent();
    submit();
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(copy.errors.rate));

    endpoint(null);
    submit();
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(copy.errors.network));
  });
});
