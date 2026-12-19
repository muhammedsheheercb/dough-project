import type { Metadata, Viewport } from "next";
import {
  Archivo_Black,
  Barlow_Condensed,
  Fraunces,
  Manrope,
} from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { MotionProvider } from "@/components/motion/motion-provider";
import { OvenEmbers } from "@/components/motion/oven-embers";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { cn } from "@/lib/utils";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});
const archivo = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo",
});

const TITLE = "Dough Project | Wood-fired pizza in Sale";
const DESCRIPTION =
  "Wood-fired pizza, burgers and döner in Sale, straight from the brick oven at Dough Project. See the menu, find us and order online.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Dough Project",
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Dough Project",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#120d0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <ViewTransitions>
      <html
        lang="en-GB"
        className={cn(
          fraunces.variable,
          manrope.variable,
          barlow.variable,
          archivo.variable,
        )}
      >
        <body>
          <noscript>
            <style>
              {"[data-reveal]{opacity:1!important;translate:none!important}"}
            </style>
          </noscript>
          <div
            aria-hidden
            className="progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-crimson"
            style={{ transform: "scaleX(0)" }}
          />
          <SmoothScroll />
          <OvenEmbers />
          <MotionProvider>
            <SiteNav />
            <main>{children}</main>
            <SiteFooter />
          </MotionProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
