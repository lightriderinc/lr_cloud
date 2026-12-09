import ApiKeyPanel from "@/components/apiKey/ApiKeyPanel";
import InfoBox from "@/components/InfoBox";
import Link from "next/link";

export const metadata = { title: "API Keys | Light Rider Cloud" };

/**
 * Settings > API Keys: the account's ONE Light Rider API key. It is the same
 * key (same ApiKey row) the entropy platform manages on its own API Keys page,
 * so a change here applies to every Light Rider platform immediately. Sign-in
 * is enforced by the settings layout and again by /api/settings/tokens.
 */
export default function ApiKeysPage() {
  return (
    <div className="animate-fade-in-up flex max-w-3xl flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-gray-700">API Keys</h1>
        <p className="mb-12 text-sm text-gray-600">
          Access and manage your Light Rider API keys.
        </p>
      </div>

      <InfoBox>
        Your Light Rider API Key is used to authenticate and track your
        submissions. <br /> It can spend credits on all Light Rider Cloud
        solution (QPU jobs, reservations, entropy draws). Keep it secret, and
        rotate it if it is ever exposed.
      </InfoBox>
      <ApiKeyPanel />

      <p className="text-sm text-gray-600">
        Usage made with your API key is charged to your Light Rider credits and
        listed in{" "}
        <Link
          href="/settings/payment-and-history"
          className="font-medium text-blue-600 underline hover:text-[var(--brand-primary)]"
        >
          Payment &amp; History
        </Link>
        .
      </p>
    </div>
  );
}
