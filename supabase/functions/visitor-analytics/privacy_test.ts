import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { isAllowedVisitorPath, normalizeVisitorPath, shouldStoreDetails } from "./privacy.ts";

Deno.test("detailed analytics are limited to Singapore and Hong Kong", () => {
  assertEquals(shouldStoreDetails("SG"), true);
  assertEquals(shouldStoreDetails("HK"), true);
  assertEquals(shouldStoreDetails("IN"), false);
});

Deno.test("visitor events accept only public portfolio paths", () => {
  assertEquals(isAllowedVisitorPath("/academics"), true);
  assertEquals(isAllowedVisitorPath("/projects/agrisoter"), true);
  assertEquals(isAllowedVisitorPath("/projects/aerovictors"), true);
  assertEquals(isAllowedVisitorPath("/privacy-policy"), true);
  assertEquals(normalizeVisitorPath("/academics/"), "/academics");
  assertEquals(normalizeVisitorPath("/projects/agrisoter/"), "/projects/agrisoter");
  assertEquals(isAllowedVisitorPath("/admin"), false);
  assertEquals(isAllowedVisitorPath("/admin/"), false);
  assertEquals(isAllowedVisitorPath("/missing"), false);
});