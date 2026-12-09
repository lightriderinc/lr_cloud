import { requireLogtoUser } from "@/lib/auth/session";
import { getOrCreateCustomer } from "@/lib/billing/customer";
import { NextResponse } from "next/server";

type Customer = Awaited<ReturnType<typeof getOrCreateCustomer>>;

/**
 * Shared shell for session-authenticated routes that act on the caller's own
 * Customer (cloud's /api/settings/tokens*, /api/billing/wallet): signed-in
 * only, then the handler with the caller's Customer row.
 */
export async function withSignedInCustomer(
  handler: (customer: Customer) => Promise<NextResponse>,
): Promise<NextResponse> {
  let user;
  try {
    user = await requireLogtoUser();
  } catch {
    return NextResponse.json({ error: "sign_in_required", message: "Not signed in." }, { status: 401 });
  }
  const customer = await getOrCreateCustomer(user.sub, user.email);
  return handler(customer);
}
