import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "@fontsource-variable/geist/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import { Shell } from "@/components/layout/shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AI/120 — 120 Days of AI", template: "%s · AI/120" },
  description: "A four-month learning workspace for practical AI engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          storageKey="ai120.theme"
          defaultTheme="system"
          disableTransitionOnChange
        >
          <Shell>{children}</Shell>
        </ThemeProvider>
      </body>
    </html>
  );
}
