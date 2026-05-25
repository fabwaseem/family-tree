"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutIcon, SignOutIcon, UserIcon } from "@phosphor-icons/react";
import toast from "react-hot-toast";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut, useSession } from "@/lib/auth-client";
import { getUserInitials } from "@/lib/user-display";
import { cn } from "@/lib/utils";

type NavbarUserMenuProps = {
  className?: string;
  onNavigate?: () => void;
  layout?: "dropdown" | "stack";
};

function UserAvatar({
  image,
  name,
  email,
  className,
  rounded = "full",
}: {
  image?: string | null;
  name?: string | null;
  email?: string | null;
  className?: string;
  rounded?: "full" | "md";
}) {
  const initials = getUserInitials(name, email);
  const displayName = name ?? email ?? "Account";
  const radius =
    rounded === "md"
      ? "rounded-md after:rounded-md"
      : "rounded-full after:rounded-full";

  return (
    <Avatar className={cn("size-9", radius, className)}>
      {image ? (
        <AvatarImage
          src={image}
          alt={displayName}
          className={rounded === "md" ? "rounded-md" : "rounded-full"}
        />
      ) : null}
      <AvatarFallback
        className={cn(
          "text-xs font-medium",
          rounded === "md" ? "rounded-md" : "rounded-full",
        )}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

export function NavbarUserMenu({
  className,
  onNavigate,
  layout = "dropdown",
}: NavbarUserMenuProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [signingOut, setSigningOut] = useState(false);

  const user = session?.user;

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Signed out successfully.");
          onNavigate?.();
          router.push("/");
          router.refresh();
        },
        onError: () => {
          toast.error("Could not sign out. Try again.");
          setSigningOut(false);
        },
      },
    });
  };

  if (isPending) {
    return (
      <div
        className={cn(
          "size-9 shrink-0 animate-pulse rounded-md bg-muted",
          layout === "stack" && "w-full rounded-md",
          className,
        )}
        aria-hidden
      />
    );
  }

  if (!user) {
    return null;
  }

  const displayName = user.name ?? user.email ?? "Account";

  if (layout === "stack") {
    return (
      <div className={cn("w-full space-y-3", className)}>
        <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-3">
          <UserAvatar image={user.image} name={user.name} email={user.email} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {displayName}
            </p>
            {user.email ? (
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            ) : null}
          </div>
        </div>
        <Button
          variant="outline"
          className="h-11 w-full"
          disabled={signingOut}
          onClick={handleSignOut}
        >
          <SignOutIcon className="size-4" />
          {signingOut ? "Signing out…" : "Sign out"}
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className={cn("size-9 shrink-0", className)}
            disabled={signingOut}
          >
            <UserAvatar
              image={user.image}
              name={user.name}
              email={user.email}
              rounded="md"
              className="size-7 after:border-0"
            />
            <span className="sr-only">Account menu for {displayName}</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-0.5">
              <span className="truncate text-sm font-medium text-foreground">
                {displayName}
              </span>
              {user.email ? (
                <span className="truncate text-xs text-muted-foreground">
                  {user.email}
                </span>
              ) : null}
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            onNavigate?.();
            router.push("/dashboard");
          }}
        >
          <LayoutIcon className="size-4" />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            onNavigate?.();
            router.push("/");
          }}
        >
          <UserIcon className="size-4" />
          Home
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={signingOut}
          onClick={handleSignOut}
        >
          <SignOutIcon className="size-4" />
          {signingOut ? "Signing out…" : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
