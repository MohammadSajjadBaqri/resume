export interface VisitorLocation {
  countryCode: string;
  countryName: string;
}

const COUNTRY_KEY = "visitor-analytics-country-v1";
let pendingLocationRequest: Promise<VisitorLocation | null> | null = null;

export function detectVisitorLocation(): Promise<VisitorLocation | null> {
  try {
    const cached = window.sessionStorage.getItem(COUNTRY_KEY);
    if (cached) {
      const parsed: unknown = JSON.parse(cached);
      if (
        typeof parsed === "object" && parsed !== null &&
        "code" in parsed && typeof parsed.code === "string" &&
        "name" in parsed && typeof parsed.name === "string"
      ) {
        return Promise.resolve({ countryCode: parsed.code, countryName: parsed.name });
      }
    }
  } catch {
    // Continue with a network lookup when browser storage is unavailable.
  }

  if (!pendingLocationRequest) pendingLocationRequest = fetchVisitorLocation();
  return pendingLocationRequest;
}

async function fetchVisitorLocation(): Promise<VisitorLocation | null> {
  try {
    const response = await fetch("https://ipapi.co/json/", { headers: { Accept: "application/json" } });
    if (!response.ok) return null;
    const payload: unknown = await response.json();
    if (typeof payload !== "object" || payload === null || !("country_code" in payload) || !("country_name" in payload)) return null;
    const countryCode = payload.country_code;
    const countryName = payload.country_name;
    if (typeof countryCode !== "string" || !/^[A-Za-z]{2}$/.test(countryCode) || typeof countryName !== "string" || !countryName.trim()) return null;

    const result = { code: countryCode.toUpperCase(), name: countryName.trim().slice(0, 80) };
    window.sessionStorage.setItem(COUNTRY_KEY, JSON.stringify(result));
    return { countryCode: result.code, countryName: result.name };
  } catch {
    return null;
  } finally {
    pendingLocationRequest = null;
  }
}
