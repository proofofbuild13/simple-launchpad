import { describe, expect, it } from "vitest";
import { getRoleHomePath } from "./authNavigation";

describe("getRoleHomePath", () => {
  it("routes Startup accounts to the Startup space", () => {
    expect(getRoleHomePath("startup")).toBe("/startup");
  });

  it("routes Builder accounts to Collective", () => {
    expect(getRoleHomePath("builder")).toBe("/collective");
  });

  it("does not guess a destination for other or missing roles", () => {
    expect(getRoleHomePath("admin")).toBeNull();
    expect(getRoleHomePath(null)).toBeNull();
  });
});