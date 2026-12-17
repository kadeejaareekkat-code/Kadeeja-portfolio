import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { LightboxProvider } from "@/components/Lightbox";
import { PROFILE } from "@/content/site";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kadeeja-ka.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Kadeeja KA — Architect", template: "%s — Kadeeja KA, Architect" },
  description:
    "Portfolio of Kadeeja KA, architect: high-rise, residential, institutional, healthcare, exhibition and interior projects across Kerala, with UAE exposure.",
  openGraph: {
    title: "Kadeeja KA — Architect",
    description: "Architectural portfolio: spatial planning, concept development, design and execution.",
    images: [{ url: "/projects/skywave/01-aerial-render-1280.webp", width: 1280, height: 1280 }],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  authors: [{ name: PROFILE.name }],
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.imgmask::after{display:none!important}.work{animation:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <LightboxProvider>{children}</LightboxProvider>
      </body>
    </html>
  );
}
