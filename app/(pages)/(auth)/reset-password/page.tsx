import { Suspense } from "react";

import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { getAuthMetadata } from "@/lib/seo/pages";

export const metadata = getAuthMetadata("reset-password");

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
