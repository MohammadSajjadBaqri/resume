import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { isAllowedVisitorPath, shouldStoreDetails } from "./privacy.ts";

Deno.test("detailed analytics are limited to Singapore and Hong Kong", () => {
  assertEquals(shouldStoreDetails("SG"), true);
  assertEquals(shouldStoreDetails("HK"), true);
  assertEquals(shouldStoreDetails("IN"), false);
});

Deno.test("visitor events accept only public portfolio paths", () => {
  assertEquals(isAllowedVisitorPath("/academics"), true);
  assertEquals(isAllowedVisitorPath("/admin"), false);
  assertEquals(isAllowedVisitorPath("/missing"), false);
});