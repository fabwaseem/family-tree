import { Geist, Geist_Mono, Outfit } from "next/font/google";

import "./globals.css";

import { SkipLink } from "@/components/common/skip-link";
import { ThemeProvider } from "@/components/providers/theme-provider";
import ToastProvider from "@/components/providers/toast-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { rootMetadata } from "@/lib/seo/metadata";
import { rootViewport } from "@/lib/seo/viewport";
import { cn } from "@/lib/utils";

export const metadata = rootMetadata;
export const viewport = rootViewport;

const geistMonoHeading = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-heading",
});

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        outfit.variable,
        geistMonoHeading.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
