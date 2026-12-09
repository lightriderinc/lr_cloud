import { NextResponse } from "next/server";
import { rotateApiKeyFor } from "@/lib/auth/apiKeys";
import { withSignedInCustomer } from "@/lib/auth/withSignedInCustomer";

/**
 * POST /api/settings/tokens/rotate -> { key, keyPrefix }, shown once.
 * The old key stops working the instant this commits, on every platform.
 */
export async function POST() {
  return withSignedInCustomer(async (customer) =>
    NextResponse.json(await rotateApiKeyFor(customer.id), { headers: { "Cache-Control": "no-store" } }),
  );
}
