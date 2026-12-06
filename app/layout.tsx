import type { Metadata, Viewport } from "next";
import { Prompt } from "next/font/google";
import { shop } from "@/data/site";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "700"],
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
  themeColor: "#ee5d38",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={prompt.variable}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
