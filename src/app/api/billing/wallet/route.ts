import { NextResponse } from "next/server";
import { withSignedInCustomer } from "@/lib/auth/withSignedInCustomer";
import { sweepStaleEntropyCharges } from "@/lib/billing/entropyCharges";
import { getWalletPage } from "@/lib/billing/entropyWallet";

/**
 * GET /api/billing/wallet?cursor=<ledgerEntryId>
 *
 * The caller's own shared wallet: balance and one page of the whole credit
 * ledger, newest first (every platform's activity). Same data the entropy
 * platform reads through /api/internal/entropy/wallet, including refunding
 * this user's own abandoned entropy charges first.
 */
export async function GET(request: Request) {
  return withSignedInCustomer(async (customer) => {
    await sweepStaleEntropyCharges(customer.id);
    const cursor = new URL(request.url).searchParams.get("cursor");
    return NextResponse.json(await getWalletPage(customer.id, cursor), {
      headers: { "Cache-Control": "no-store" },
    });
  });
}
