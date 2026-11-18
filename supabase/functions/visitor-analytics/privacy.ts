export function shouldStoreDetails(countryCode: string): boolean {
  return ["SG", "HK"].includes(countryCode.trim().toUpperCase());
}

export function isAllowedVisitorPath(path: string): boolean {
  return normalizeVisitorPath(path) !== null;
}

export function normalizeVisitorPath(path: string): string | null {
  const allowedPaths = [
    "/", "/academics", "/projects", "/projects/agrisoter", "/projects/aerovictors",
    "/achievements", "/contact", "/privacy-policy",
  ];
  const normalizedPath = path === "/" ? path : path.replace(/\/+$/, "");
  return allowedPaths.includes(normalizedPath) ? normalizedPath : null;
}