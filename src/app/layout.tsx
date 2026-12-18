import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { SiteThemeProvider } from "../components/showcase/SiteThemeProvider";
import { ShowcaseShell } from "../components/showcase/ShowcaseShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "dot-react-comment-lib | Universal Threaded Comments for React & Next.js",
  description:
    "High-performance, ultra-customizable nested threaded comments component library for React and Next.js with DB schema presets, @mentions, reactions, search, and pagination.",
};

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
      <body className={`${inter.className} min-h-full antialiased`}>
        <AppRouterCacheProvider>
          <SiteThemeProvider>
            <ShowcaseShell>{children}</ShowcaseShell>
          </SiteThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
