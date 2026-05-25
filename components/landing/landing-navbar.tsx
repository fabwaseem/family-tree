"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  CurrencyDollarIcon,
  ListIcon,
  QuestionIcon,
  SparkleIcon,
  StepsIcon,
  TreeStructureIcon,
} from "@phosphor-icons/react";

import { ModeToggle } from "@/components/common/theme-toggle";
import { NavbarAuthActions } from "@/components/landing/navbar-auth-actions";
import { NavbarUserMenu } from "@/components/landing/navbar-user-menu";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { scrollToSection, useActiveSection } from "@/hooks/use-active-section";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const brandName = "Kinora";
const brandTagline = "Map your roots, connect your family";

const navLinks = [
  { label: "Features", href: "#features", icon: SparkleIcon },
  { label: "How it works", href: "#how-it-works", icon: StepsIcon },
  { label: "Pricing", href: "#pricing", icon: CurrencyDollarIcon },
  { label: "FAQ", href: "#faq", icon: QuestionIcon },
] as const;

const sectionIds = navLinks.map((link) => link.href.slice(1));

function getSectionId(href: string) {
  return href.startsWith("#") ? href.slice(1) : "";
}

export function LandingNavbar() {
  const { data: session, isPending } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  const isLoggedIn = Boolean(session?.user);

  const activeStyles = useMemo(
    () => ({
      desktop:
        "font-medium text-foreground after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary",
      mobile: "bg-primary/10 text-primary ring-1 ring-primary/20",
      mobileIcon: "bg-primary text-primary-foreground",
    }),
    [],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMobileMenu = () => setOpen(false);

  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;

    event.preventDefault();
    scrollToSection(href);
    closeMobileMenu();
  };

  const isActive = (href: string) => getSectionId(href) === activeSection;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/70"
          : "bg-background/40 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none",
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 font-heading text-base font-semibold text-foreground sm:text-lg"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <TreeStructureIcon className="size-4" weight="fill" />
          </span>
          <span className="truncate">{brandName}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleSectionClick(event, item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative text-sm transition-colors",
                isActive(item.href)
                  ? activeStyles.desktop
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <ModeToggle />
            {isPending ? (
              <div className="size-9 animate-pulse rounded-md bg-muted" aria-hidden />
            ) : isLoggedIn ? (
              <NavbarUserMenu />
            ) : (
              <NavbarAuthActions />
            )}
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9 md:hidden"
                  aria-expanded={open}
                  aria-label="Open menu"
                >
                  <ListIcon className="size-5" />
                </Button>
              }
            />
            <SheetContent
              side="right"
              showCloseButton
              className="flex w-full max-w-[min(100vw,24rem)] flex-col gap-0 border-l border-border p-0 sm:max-w-sm"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>

              <div className="relative overflow-hidden border-b border-border px-5 pb-5 pt-6">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 landing-hero-glow opacity-60"
                />
                <Link
                  href="/"
                  onClick={closeMobileMenu}
                  className="relative flex items-center gap-3"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <TreeStructureIcon className="size-5" weight="fill" />
                  </span>
                  <span>
                    <span className="block font-heading text-lg font-semibold text-foreground">
                      {brandName}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {brandTagline}
                    </span>
                  </span>
                </Link>
              </div>

              <nav className="flex-1 overflow-y-auto px-3 py-4">
                <p className="mb-2 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Menu
                </p>
                <ul className="space-y-1">
                  {navLinks.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(event) => handleSectionClick(event, item.href)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-xl px-3 py-3 text-[0.9375rem] font-medium transition-colors",
                            active
                              ? activeStyles.mobile
                              : "text-foreground hover:bg-muted active:bg-muted/80",
                          )}
                        >
                          <span
                            className={cn(
                              "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                              active
                                ? activeStyles.mobileIcon
                                : "bg-primary/10 text-primary",
                            )}
                          >
                            <Icon className="size-4" weight="duotone" />
                          </span>
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto border-t border-border bg-muted/30 p-4">
                {isPending ? (
                  <div className="space-y-2">
                    <div className="h-11 w-full animate-pulse rounded-md bg-muted" />
                    <div className="h-11 w-full animate-pulse rounded-md bg-muted" />
                  </div>
                ) : isLoggedIn ? (
                  <NavbarUserMenu layout="stack" onNavigate={closeMobileMenu} />
                ) : (
                  <NavbarAuthActions layout="stack" onNavigate={closeMobileMenu} />
                )}
                <Separator className="my-4" />
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs text-muted-foreground">Theme</span>
                  <ModeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
