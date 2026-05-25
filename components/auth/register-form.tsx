"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { AuthDivider } from "@/components/auth/auth-divider";
import { AuthFormField } from "@/components/auth/auth-form-field";
import { AuthShell } from "@/components/auth/auth-shell";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldGroup } from "@/components/ui/field";
import { signUp } from "@/lib/auth-client";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    const { error } = await signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      callbackURL: "/",
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Could not create your account.");
      return;
    }

    toast.success("Account created successfully!");
    router.push("/");
    router.refresh();
  });

  return (
    <AuthShell
      title="Create your account"
      description="Start building your family tree with Kinora"
    >
      <form onSubmit={onSubmit} noValidate>
        <FieldGroup className="gap-5">
          <GoogleSignInButton />
          <AuthDivider />

          <AuthFormField
            control={form.control}
            name="name"
            label="Full name"
            autoComplete="name"
            placeholder="Jane Doe"
          />

          <AuthFormField
            control={form.control}
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
          />

          <AuthFormField
            control={form.control}
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />

          <Button type="submit" size="lg" className="h-11 w-full" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </Button>

          <FieldDescription className="text-center text-sm">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-foreground hover:text-primary"
            >
              Sign in
            </Link>
          </FieldDescription>
        </FieldGroup>
      </form>
    </AuthShell>
  );
}
