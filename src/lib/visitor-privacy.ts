export function shouldStoreDetails(countryCode: string): boolean {
  return ["SG", "HK"].includes(countryCode.trim().toUpperCase());
}

export function isAllowedVisitorPath(path: string): boolean {
  return [
    "/", "/academics", "/projects", "/projects/agrisoter", "/projects/aerovictors",
    "/achievements", "/contact", "/privacy-policy",
  ].includes(path);
}

export function clampDurationSeconds(seconds: number): number {
  return Number.isInteger(seconds) ? Math.max(0, Math.min(1800, seconds)) : 0;
}