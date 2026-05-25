"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { AuthFormField } from "@/components/auth/auth-form-field";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldGroup } from "@/components/ui/field";
import { resetPassword } from "@/lib/auth-client";
import { resetPasswordSchema, type ResetPasswordInput } from "@/lib/validations/auth";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  const token = searchParams.get("token");
  const hasError = searchParams.get("error") === "INVALID_TOKEN";

  const isInvalid = useMemo(() => hasError || !token, [hasError, token]);

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    if (!token) return;

    setLoading(true);
    const { error } = await resetPassword({
      newPassword: values.password,
      token,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Could not reset password.");
      return;
    }

    toast.success("Password updated. You can sign in now.");
    router.push("/login");
  });

  if (isInvalid) {
    return (
      <AuthShell
        title="Link expired"
        description="This reset link is invalid or has expired"
      >
        <div className="space-y-5 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Request a new link to reset your password.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/forgot-password" />}
            className="h-11 w-full"
          >
            Request new link
          </Button>
          <FieldDescription>
            <Link
              href="/login"
              className="font-medium text-foreground hover:text-primary"
            >
              Back to sign in
            </Link>
          </FieldDescription>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Set a new password"
      description="Choose a strong password for your account"
    >
      <form onSubmit={onSubmit} noValidate>
        <FieldGroup className="gap-5">
          <AuthFormField
            control={form.control}
            name="password"
            label="New password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />

          <AuthFormField
            control={form.control}
            name="confirmPassword"
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
          />

          <Button type="submit" size="lg" className="h-11 w-full" disabled={loading}>
            {loading ? "Updating…" : "Update password"}
          </Button>

          <FieldDescription className="text-center text-sm">
            <Link
              href="/login"
              className="font-medium text-foreground hover:text-primary"
            >
              Back to sign in
            </Link>
          </FieldDescription>
        </FieldGroup>
      </form>
    </AuthShell>
  );
}
