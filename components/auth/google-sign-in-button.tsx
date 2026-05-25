"use client";

import { useState } from "react";
import { GoogleLogoIcon } from "@phosphor-icons/react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function GoogleSignInButton() {
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      toast.error("Could not sign in with Google. Try again.");
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      className="h-11 w-full"
      disabled={loading}
      onClick={handleGoogleSignIn}
    >
      <GoogleLogoIcon className="size-4" weight="bold" />
      {loading ? "Connecting…" : "Continue with Google"}
    </Button>
  );
}
