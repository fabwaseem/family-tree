"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { AuthFormField } from "@/components/auth/auth-form-field";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldGroup } from "@/components/ui/field";
import { requestPasswordReset } from "@/lib/auth-client";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    const { error } = await requestPasswordReset({
      email: values.email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Something went wrong. Try again.");
      return;
    }

    setSent(true);
    toast.success("Check your inbox for reset instructions.");
  });

  const handleTryAgain = () => {
    setSent(false);
    form.reset();
  };

  return (
    <AuthShell
      title="Forgot password?"
      description={
        sent
          ? "If an account exists for that email, we sent a reset link."
          : "Enter your email and we'll send you a reset link"
      }
    >
      {sent ? (
        <div className="space-y-5 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Didn&apos;t receive it? Check spam or try again with another email.
          </p>
          <Button
            type="button"
            variant="outline"
            className="h-11 w-full"
            onClick={handleTryAgain}
          >
            Try another email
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
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <FieldGroup className="gap-5">
            <AuthFormField
              control={form.control}
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
            />

            <Button type="submit" size="lg" className="h-11 w-full" disabled={loading}>
              {loading ? "Sending…" : "Send reset link"}
            </Button>

            <FieldDescription className="text-center text-sm">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-medium text-foreground hover:text-primary"
              >
                Sign in
              </Link>
            </FieldDescription>
          </FieldGroup>
        </form>
      )}
    </AuthShell>
  );
}
