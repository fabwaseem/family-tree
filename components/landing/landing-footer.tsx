import Link from "next/link";
import { RocketLaunchIcon } from "@phosphor-icons/react/ssr";

const brandName = "LaunchKit";

const repoUrl = "https://github.com/fabwaseem/nextjs-saas-starter";

const footerLinks = [
  { label: "GitHub", href: repoUrl },
  { label: "Documentation", href: `${repoUrl}#readme` },
  { label: "Issues", href: `${repoUrl}/issues` },
  { label: "Discussions", href: `${repoUrl}/discussions` },
];

const copyright = `© ${new Date().getFullYear()} LaunchKit. MIT License.`;

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
            <Link
              href="/"
              className="flex items-center gap-2 font-heading text-lg font-semibold text-foreground"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <RocketLaunchIcon className="size-4" weight="fill" />
              </span>
              {brandName}
            </Link>

            <nav className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:flex-wrap sm:justify-end sm:gap-6">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-border pt-6 text-center sm:pt-8">
            <p className="text-xs text-muted-foreground sm:text-sm">{copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
