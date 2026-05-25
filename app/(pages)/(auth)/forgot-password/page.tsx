import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { getAuthMetadata } from "@/lib/seo/pages";

export const metadata = getAuthMetadata("forgot-password");

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
