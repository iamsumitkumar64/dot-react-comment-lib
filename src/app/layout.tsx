import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { DocsVersionProvider } from "../components/showcase/DocsVersionProvider";
import { ShowcaseShell } from "../components/showcase/ShowcaseShell";
import { SiteThemeProvider } from "../components/showcase/SiteThemeProvider";
import "./globals.css";
import { baseMetadata } from "./metadata";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = baseMetadata;

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('dot-comments-theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.className} ${sourceSerif.variable} min-h-full antialiased`}>
        <SiteThemeProvider>
          <DocsVersionProvider>
            <ShowcaseShell>{children}</ShowcaseShell>
          </DocsVersionProvider>
        </SiteThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
