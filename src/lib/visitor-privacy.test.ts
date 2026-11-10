import { describe, expect, it } from "vitest";
import { clampDurationSeconds, isAllowedVisitorPath, shouldStoreDetails } from "./visitor-privacy";

describe("visitor privacy rules", () => {
  it("stores detailed analytics only for opted-in Singapore and Hong Kong visitors", () => {
    expect(shouldStoreDetails(true, "SG")).toBe(true);
    expect(shouldStoreDetails(true, "HK")).toBe(true);
    expect(shouldStoreDetails(false, "SG")).toBe(false);
    expect(shouldStoreDetails(true, "IN")).toBe(false);
  });

  it("accepts only public portfolio page paths", () => {
    expect(isAllowedVisitorPath("/academics")).toBe(true);
    expect(isAllowedVisitorPath("/admin")).toBe(false);
    expect(isAllowedVisitorPath("/unknown")).toBe(false);
  });

  it("keeps each visit duration between zero and 1800 seconds", () => {
    expect(clampDurationSeconds(-1)).toBe(0);
    expect(clampDurationSeconds(1801)).toBe(1800);
    expect(clampDurationSeconds(1800)).toBe(1800);
    expect(clampDurationSeconds(2.5)).toBe(0);
  });
});