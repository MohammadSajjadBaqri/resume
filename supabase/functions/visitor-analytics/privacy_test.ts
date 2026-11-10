import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { isAllowedVisitorPath, shouldStoreDetails } from "./privacy.ts";

Deno.test("detailed analytics require consent and Singapore or Hong Kong", () => {
  assertEquals(shouldStoreDetails(true, "SG"), true);
  assertEquals(shouldStoreDetails(true, "HK"), true);
  assertEquals(shouldStoreDetails(false, "SG"), false);
  assertEquals(shouldStoreDetails(true, "IN"), false);
});

Deno.test("visitor events accept only public portfolio paths", () => {
  assertEquals(isAllowedVisitorPath("/academics"), true);
  assertEquals(isAllowedVisitorPath("/admin"), false);
  assertEquals(isAllowedVisitorPath("/missing"), false);
});