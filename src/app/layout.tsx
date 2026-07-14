import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { AppProviders } from "@/providers";
import { Toaster } from "@/components/ui/sonner";
import { FloatingAIAssistant } from "@/components/layout/floating-ai-assistant";
import { Onboarding } from "@/components/onboarding";
import { AccentApplier } from "@/components/accent-applier";
import { PreferencesApplier } from "@/components/preferences-applier";
import { AICommandWheel } from "@/components/ui/ai-command-wheel";
import { AppChrome } from "@/components/layout/app-chrome";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GIAx OS",
  description: "Production-Grade AI Student Operating System",
};

/**
 * Nonce-based CSP (see src/proxy.ts) is applied at request time, so every route
 * must render dynamically — a fresh nonce cannot be baked into a statically
 * pre-rendered page. This opts the whole app into dynamic rendering.
 */
export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-full flex flex-col md:flex-row bg-background text-foreground">
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <AppProviders>
              <AccentApplier />
              <PreferencesApplier />
              <AppChrome
                sidebar={<Sidebar />}
                header={<Header />}
                extras={
                  <>
                    <Toaster />
                    <FloatingAIAssistant />
                    <AICommandWheel />
                    <Onboarding />
                  </>
                }
              >
                {children}
              </AppChrome>
            </AppProviders>
          </ThemeProvider>
        </body>
      </html>
  );
}
