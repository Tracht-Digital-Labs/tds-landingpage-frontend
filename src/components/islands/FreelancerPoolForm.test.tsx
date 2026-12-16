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

const type = (id: string, value: string) =>
  fireEvent.change(document.getElementById(id)!, { target: { value } });

function fillRequired() {
  type("pool-name", "Erika Muster");
  type("pool-email", "erika@example.org");
  type("pool-skills", "React, TypeScript");
}

const consent = () => fireEvent.click(screen.getByRole("checkbox"));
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
  it("sends nothing without consent and says why", async () => {
    endpoint();
    fillRequired();
    submit();
    expect((await screen.findByRole("alert")).textContent).toBe(copy.errors.consent);
    expect(posted).toHaveLength(0);
  });

  it("refuses a profile link that is not a full web address", async () => {
    endpoint();
    fillRequired();
    type("pool-links", "linkedin.com/in/erika");
    consent();
    submit();
    expect((await screen.findByRole("alert")).textContent).toBe(copy.errors.links);
    expect(posted).toHaveLength(0);
  });

  it("posts the sign-up with consent, the language and only filled links", async () => {
    endpoint();
    fillRequired();
    type("pool-links", "https://www.linkedin.com/in/erika");
    fireEvent.click(screen.getByRole("button", { name: copy.form.addLink }));
    consent();
    submit();
    expect(await screen.findByText(copy.success.title)).toBeTruthy();
    expect(posted[0]).toMatchObject({
      name: "Erika Muster",
      email: "erika@example.org",
      skills: "React, TypeScript",
      links: ["https://www.linkedin.com/in/erika"],
      lang: "de",
      consent: true,
      website: "",
    });
  });

  it("shows the API's field error", async () => {
    endpoint(422, { error: "Invalid sign-up", field: "phone" });
    fillRequired();
    consent();
    submit();
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(copy.errors.phone));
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
