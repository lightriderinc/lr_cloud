import { NextResponse } from "next/server";
import { createApiKeyFor, getApiKeyInfo, revokeApiKeyFor } from "@/lib/auth/apiKeys";
import { withSignedInCustomer } from "@/lib/auth/withSignedInCustomer";

// No `runtime`/`dynamic` exports: cacheComponents rejects them, Node.js is the
// default runtime, and every request here reads the session so it is never cached.

/**
 * GET/POST/DELETE /api/settings/tokens
 *
 * The signed-in user's ONE Light Rider API key: the same functions and the
 * same ApiKey row as the entropy platform's /api/internal/entropy/api-key, so
 * a change on any Light Rider site applies to all of them at once.
 *
 * GET    -> { apiKey: { keyPrefix, createdAt, lastUsedAt, rotatedAt } | null }
 * POST   -> { key, keyPrefix }  (shown once) | 409 if a key exists (rotate instead)
 * DELETE -> { revoked: true }
 */
export async function GET() {
  return withSignedInCustomer(async (customer) =>
    NextResponse.json({ apiKey: await getApiKeyInfo(customer.id) }, { headers: { "Cache-Control": "no-store" } }),
  );
}

export async function POST() {
  return withSignedInCustomer(async (customer) => {
    const created = await createApiKeyFor(customer.id);
    if (!created) {
      return NextResponse.json(
        { error: "key_exists", message: "Key already exists. Rotate instead of generating a new one." },
        { status: 409 },
      );
    }
    return NextResponse.json(created, { headers: { "Cache-Control": "no-store" } });
  });
}

export async function DELETE() {
  return withSignedInCustomer(async (customer) => {
    await revokeApiKeyFor(customer.id);
    return NextResponse.json({ revoked: true });
  });
}
