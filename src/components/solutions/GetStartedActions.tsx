import { handleSignIn } from "@/app/actions/auth";
import LoginButton from "@/components/auth/LoginButton";
import LRLinkButton from "@/components/ui/LRLinkButton";
import { getIsAuthenticated } from "@/lib/auth/session";
import { Suspense } from "react";
import { MdArrowForward } from "react-icons/md";

// Primary call to action: sign-up for visitors, manage credits for signed-in
// users. (Solution page heroes link straight to their platform instead.)
// Reads the session cookie, so it streams in behind its own Suspense boundary;
// the fallback reserves the button's space to avoid a layout shift.
export default function GetStartedActions() {
  return (
    <Suspense fallback={<div className="h-9 w-40" aria-hidden />}>
      <GetStartedButton />
    </Suspense>
  );
}

async function GetStartedButton() {
  // Cookie-only check: no Logto userinfo round trip, so this streams in fast.
  const isAuthenticated = await getIsAuthenticated();

  if (!isAuthenticated) {
    return (
      <div>
        <LoginButton onSignIn={handleSignIn} register />
      </div>
    );
  }

  return (
    <LRLinkButton href="/settings/manage-credits" icon={<MdArrowForward />}>
      Manage credits
    </LRLinkButton>
  );
}
