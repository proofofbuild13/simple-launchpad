import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

const project = {
  id: "project-1",
  founder_id: "founder-1",
  title: "AI Resume Builder & ATS Optimization Agent",
  short_description: "Build a helpful resume assistant.",
  engagement_type: "project_hire",
  status: "open",
  hire_locked: false,
  deadline: null,
  budget: 800,
  description: "Problem details",
  requirements: "Requirements details",
  deliverables: "Deliverables details",
};

function makeQuery(table: string) {
  const query: any = {
    select: () => query,
    eq: () => query,
    order: () => query,
    maybeSingle: async () => ({ data: table === "projects" ? project : null, error: null }),
    then: (resolve: any, reject: any) => Promise.resolve({ data: [], error: null }).then(resolve, reject),
  };
  return query;
}

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: (table: string) => makeQuery(table) },
}));

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({ user: { id: "builder-1" }, role: "builder" }),
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return { ...actual, useParams: () => ({ id: "project-1" }) };
});

import ProjectDetail from "./ProjectDetail";

describe("ProjectDetail submission action", () => {
  afterEach(cleanup);
  beforeEach(() => vi.clearAllMocks());

  it("shows the submit action inline above project details without a separate tab", async () => {
    render(<MemoryRouter><ProjectDetail /></MemoryRouter>);

    expect(await screen.findByRole("heading", { name: project.title })).toBeTruthy();
    const submitLink = await screen.findByRole("link", { name: "Submit your idea" });
    expect(submitLink.getAttribute("href")).toBe("/projects/project-1/submit");
    expect(screen.getByText("Review the problem, check the requirements, build the deliverables, and submit your idea to join the project.")).toBeTruthy();
    expect(screen.queryByRole("tab")).toBeNull();
    expect(screen.getByText("Problem details")).toBeTruthy();
  });
});