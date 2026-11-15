export function shouldStoreDetails(countryCode: string): boolean {
  return ["SG", "HK"].includes(countryCode.trim().toUpperCase());
}

export function isAllowedVisitorPath(path: string): boolean {
  return [
    "/", "/academics", "/projects", "/projects/agrisoter", "/projects/aerovictors",
    "/achievements", "/contact", "/privacy-policy",
  ].includes(path);
}