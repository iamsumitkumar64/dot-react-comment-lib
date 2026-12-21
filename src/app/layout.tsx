import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { SiteThemeProvider } from "../components/showcase/SiteThemeProvider";
import { ShowcaseShell } from "../components/showcase/ShowcaseShell";
import { baseMetadata } from "./metadata";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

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
        <AppRouterCacheProvider>
          <SiteThemeProvider>
            <ShowcaseShell>{children}</ShowcaseShell>
          </SiteThemeProvider>
        </AppRouterCacheProvider>
        <Analytics />
      </body>
    </html>
  );
}
