import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Anek_Bangla, Baloo_Da_2, Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

// All four are variable fonts, so every weight is available without listing them.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const displayBn = Baloo_Da_2({ subsets: ["bengali"], variable: "--f-display-bn", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const bodyBn = Anek_Bangla({ subsets: ["bengali"], variable: "--f-body-bn", display: "swap" });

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
    <html lang="en" className={`${display.variable} ${displayBn.variable} ${body.variable} ${bodyBn.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <div className="page-shell">
          <main id="main" className="page-main">{children}</main>
          <Sidebar />
        </div>
        <Footer />
      </body>
    </html>
  );
}
