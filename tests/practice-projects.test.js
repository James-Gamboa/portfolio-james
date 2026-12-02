import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import enData from "@/data/portfolio.json";
import esData from "@/data/portfolio-es.json";
import { splitProjects } from "@/utils/clientProjects";

const EXPECTED = [
  {
    title: "Costa Rica Landing",
    imageSrc: "/img/projects/costa-rica-landing.webp",
    enUrl: "https://costa-rica-landing-livid.vercel.app/",
    esUrl: "https://costa-rica-landing-livid.vercel.app/",
  },
  {
    title: "Agentic Design System",
    imageSrc: "/img/projects/agentic-design-system.webp",
    enUrl: "https://agentic-design-system-seven.vercel.app/en",
    esUrl: "https://agentic-design-system-seven.vercel.app/es",
  },
];

const byTitle = (data, title) => data.projects.find((p) => p.title === title);

describe.each(EXPECTED)("practice project $title", (expected) => {
  const en = byTitle(enData, expected.title);
  const es = byTitle(esData, expected.title);

  it("exists in en and es", () => {
    expect(en).toBeDefined();
    expect(es).toBeDefined();
  });

  it("shares id, category and image across locales", () => {
    expect(es.id).toBe(en.id);
    expect(es.category).toBe("experiment");
    expect(en.category).toBe("experiment");
    expect(en.imageSrc).toBe(expected.imageSrc);
    expect(es.imageSrc).toBe(expected.imageSrc);
  });

  it("links to the live site per locale", () => {
    expect(en.url).toBe(expected.enUrl);
    expect(es.url).toBe(expected.esUrl);
  });

  it("has an existing screenshot in public/", () => {
    expect(existsSync(join("public", expected.imageSrc))).toBe(true);
  });

  it("has localized copy", () => {
    expect(en.description.length).toBeGreaterThan(40);
    expect(es.description.length).toBeGreaterThan(40);
    expect(es.description).not.toBe(en.description);
  });

  it("renders as practice, not client work", () => {
    const { client, other } = splitProjects(en.projects ?? enData.projects);
    expect(client.map((p) => p.title)).not.toContain(expected.title);
    expect(other.map((p) => p.title)).toContain(expected.title);
  });
});
