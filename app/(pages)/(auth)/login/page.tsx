import { Suspense } from "react";

import { LoginForm } from "@/components/auth/login-form";
import { getAuthMetadata } from "@/lib/seo/pages";

export const metadata = getAuthMetadata("login");

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
