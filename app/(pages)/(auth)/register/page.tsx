import { RegisterForm } from "@/components/auth/register-form";
import { getAuthMetadata } from "@/lib/seo/pages";

export const metadata = getAuthMetadata("register");

export default function RegisterPage() {
  return <RegisterForm />;
}
