export function shouldStoreDetails(consent: boolean, countryCode: string): boolean {
  return consent && ["SG", "HK"].includes(countryCode.trim().toUpperCase());
}

export function isAllowedVisitorPath(path: string): boolean {
  return ["/", "/academics", "/projects", "/achievements", "/contact"].includes(path);
}

export function clampDurationSeconds(seconds: number): number {
  return Number.isInteger(seconds) ? Math.max(0, Math.min(1800, seconds)) : 0;
}