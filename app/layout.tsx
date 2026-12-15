import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import ScrollProgress from "@/components/ScrollProgress";
import { site } from "@/data/site";

const title = `${site.name} — Performance Marketing & Growth`;
const description =
  "Performance marketing specialist in Nagpur, India. ₹33.3L+ verified Meta ad spend, 110M+ impressions, 300+ influencers worked with globally and locally, and seven screenshot-backed case files across D2C ecommerce, real estate, retail and education.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "performance marketing",
    "Meta Ads Manager",
    "digital marketing manager",
    "ecommerce growth marketing",
    "lead generation",
    "social media marketing",
    "Nagpur digital marketer",
    "Neenad Zulkanthiwar",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0b0d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`.intro{display:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Intro />
        <ScrollProgress />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
