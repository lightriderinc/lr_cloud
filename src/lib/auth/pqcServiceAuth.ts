import { createHash, timingSafeEqual } from "crypto";
import { API_KEY_RE } from "@/lib/auth/apiKeys";
import { API_KEY_HEADER, ServiceAuthError } from "@/lib/auth/serviceAuth";

/**
 * Server-to-server auth for the PQC platform's calls to /api/internal/pqc/*.
 *
 *   X-PQC-Service-Secret: <PQC_SERVICE_SECRET>
 *     Which app is calling: the same random value is set in the cloud and PQC
 *     platform projects, one value per environment. Its own secret, not
 *     ENTROPY_BILLING_SECRET: the PQC platform only asks who owns a key and
 *     can never reach the wallet routes.
 *
 *   X-LR-Api-Key: <the user's Light Rider API key>
 *     Forwarded by the PQC platform from an upload (Veloce Desktop or the SDK).
 */
export const PQC_SECRET_HEADER = "x-pqc-service-secret";

function pqcSecretMatches(presented: string | null): boolean {
  const expected = process.env.PQC_SERVICE_SECRET ?? "";
  if (!expected) throw new ServiceAuthError("PQC_SERVICE_SECRET is not configured.", 500);
  // Hashed first so the comparison is fixed-length.
  const a = createHash("sha256").update(presented ?? "").digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b) && presented !== null && presented.length > 0;
}

/** Checks the PQC platform's secret, then returns the well-formed API key it forwards. */
export function authenticatePqcKeyLookup(request: Request): string {
  if (!pqcSecretMatches(request.headers.get(PQC_SECRET_HEADER))) {
    throw new ServiceAuthError("This caller may not look up API keys.", 403);
  }
  const key = (request.headers.get(API_KEY_HEADER) ?? "").trim();
  if (!API_KEY_RE.test(key)) throw new ServiceAuthError("Invalid API key.");
  return key;
}
