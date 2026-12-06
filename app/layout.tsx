import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Prompt } from "next/font/google";
import { shop } from "@/data/site";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

// Monospace for small technical labels (Latin and digits only).
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  // Default Firebase Hosting URL for project "kkt-service" (.firebaserc).
  // Change this if the site moves to a custom domain.
  metadataBase: new URL("https://kkt-service.web.app"),
  title: `ล้างแอร์ชุมพร | ${shop.name}`,
  description: shop.description,
  openGraph: {
    title: `${shop.name} – ${shop.byline}`,
    description: shop.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    locale: "th_TH",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below adds data-js to <html>
    // before React hydrates.
    <html lang="th" className={`${prompt.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content stays
            visible without JavaScript. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
