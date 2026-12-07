import { describe, expect, it } from "vitest";

import { CERTIFICATIONS, PROJECTS, sortInProgressFirst } from "@/data/profile";

const byTitle = (title: string) => PROJECTS.find((p) => p.title === title);

describe("Portfolio projects", () => {
  it("lists Cloud Engineer IHK as in progress with a GitHub link", () => {
    const p = byTitle("Cloud Engineer IHK");

    expect(p).toBeDefined();
    expect(p?.inProgress).toBe(true);
    expect(p?.link).toMatch(/^https:\/\/github\.com\//);
  });

  it("lists the AWS Serverless project as completed with its repository link", () => {
    const p = byTitle("AWS Serverless Order Management System");

    expect(p?.inProgress).toBeUndefined();
    expect(p?.link).toBe("https://github.com/Niyanta-cloud/AWS-Serverless-Order-Management-System");
  });

  it("always orders in-progress projects before completed ones", () => {
    const ordered = sortInProgressFirst(PROJECTS, (p) => Boolean(p.inProgress));

    expect(ordered[0]?.title).toBe("Cloud Engineer IHK");
    expect(ordered[0]?.inProgress).toBe(true);
  });

  it("always orders in-progress certifications before completed ones", () => {
    const ordered = sortInProgressFirst(CERTIFICATIONS, (c) => !c.done);

    expect(ordered[0]?.done).toBe(false);
    expect(ordered[1]?.done).toBe(false);
    expect(ordered[2]?.done).toBe(true);
  });
});
