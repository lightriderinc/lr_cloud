import { NextResponse } from "next/server";
import { findApiKey } from "@/lib/auth/apiKeys";
import { authenticatePqcKeyLookup } from "@/lib/auth/pqcServiceAuth";
import { ServiceAuthError } from "@/lib/auth/serviceAuth";

// No `runtime`/`dynamic` exports: cacheComponents rejects them, Node.js is the
// default runtime, and every request here reads headers so it is never cached.

/**
 * POST /api/internal/pqc/api-key/resolve  (PQC platform server only)
 * Headers: X-PQC-Service-Secret, X-LR-Api-Key: <the user's key>
 *
 * Who owns this Light Rider API key. The PQC platform stores a scan uploaded
 * by Veloce Desktop or the SDK under the owner's Logto id, which is also the
 * id the user signs in to the PQC platform with (one Logto tenant), so the
 * scan appears on their Dashboard. Only the owner is returned: no balance,
 * no charge. Records the key's last-used time, like every other key use.
 *
 * 200 { logtoUserId, keyPrefix }   401 invalid or revoked key   403 wrong secret
 */
export async function POST(request: Request) {
  let key: string;
  try {
    key = authenticatePqcKeyLookup(request);
  } catch (err) {
    if (err instanceof ServiceAuthError) return NextResponse.json({ error: err.message }, { status: err.status });
    throw err;
  }

  const apiKey = await findApiKey(key);
  if (!apiKey?.customer) return NextResponse.json({ error: "Invalid API key." }, { status: 401 });
  return NextResponse.json({ logtoUserId: apiKey.customer.logtoUserId, keyPrefix: apiKey.keyPrefix });
}
