import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Hind, Hind_Siliguri, Noto_Serif_Bengali, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-playfair", display: "swap" });
const serifBn = Noto_Serif_Bengali({ subsets: ["bengali"], weight: ["600", "700"], variable: "--f-serif-bn", display: "swap" });
const hind = Hind({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-hind", display: "swap" });
const hindBn = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600"], variable: "--f-hind-bn", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.nameBn} | ${site.org}`,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  ...pageMetadata({ path: "/" }),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${serifBn.variable} ${hind.variable} ${hindBn.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
