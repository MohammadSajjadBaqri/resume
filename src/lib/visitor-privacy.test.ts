import { describe, expect, it } from "vitest";
import { clampDurationSeconds, isAllowedVisitorPath, normalizeVisitorPath, shouldStoreDetails } from "./visitor-privacy";

describe("visitor privacy rules", () => {
  it("stores detailed analytics only for Singapore and Hong Kong visitors", () => {
    expect(shouldStoreDetails("SG")).toBe(true);
    expect(shouldStoreDetails("HK")).toBe(true);
    expect(shouldStoreDetails("IN")).toBe(false);
  });

  it("accepts only public portfolio page paths", () => {
    expect(isAllowedVisitorPath("/academics")).toBe(true);
    expect(isAllowedVisitorPath("/projects/agrisoter")).toBe(true);
    expect(isAllowedVisitorPath("/projects/aerovictors")).toBe(true);
    expect(isAllowedVisitorPath("/privacy-policy")).toBe(true);
    expect(normalizeVisitorPath("/academics/")).toBe("/academics");
    expect(normalizeVisitorPath("/projects/agrisoter/")).toBe("/projects/agrisoter");
    expect(isAllowedVisitorPath("/admin")).toBe(false);
    expect(isAllowedVisitorPath("/admin/")).toBe(false);
    expect(isAllowedVisitorPath("/unknown")).toBe(false);
  });

  it("keeps each visit duration between zero and 1800 seconds", () => {
    expect(clampDurationSeconds(-1)).toBe(0);
    expect(clampDurationSeconds(1801)).toBe(1800);
    expect(clampDurationSeconds(1800)).toBe(1800);
    expect(clampDurationSeconds(2.5)).toBe(0);
  });
});