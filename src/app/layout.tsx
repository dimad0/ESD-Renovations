import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import {
  generateLocalBusinessSchema,
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/schema";
import { COMPANY } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esdhomerenovations.com"),
  title: {
    default: `${COMPANY.name} | Kitchen & Bathroom Remodeling, Basement Finishing | Southeast Michigan`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Top-rated home renovation contractor in Southeast Michigan. Kitchen remodeling, bathroom remodeling, basement finishing, flooring, tiling, painting & cosmetic repair. Serving Detroit, Dearborn, Ann Arbor, Troy, Livonia & more. Free estimates — call (347) 444-4448.",
  keywords: [
    "home renovation Southeast Michigan",
    "home remodeling Southeast Michigan",
    "kitchen remodeling Detroit",
    "kitchen remodel Dearborn MI",
    "kitchen renovation Ann Arbor",
    "bathroom remodeling Southeast Michigan",
    "bathroom remodel Detroit",
    "bathroom renovation Michigan",
    "basement finishing Southeast Michigan",
    "basement remodel Detroit",
    "finished basement Michigan",
    "flooring installation Southeast Michigan",
    "hardwood floor installation Detroit",
    "LVP flooring Michigan",
    "tile installation Southeast Michigan",
    "backsplash installation Michigan",
    "painting services Southeast Michigan",
    "interior painting Detroit",
    "exterior painting Michigan",
    "home improvement contractor Southeast Michigan",
    "residential renovation Southeast Michigan",
    "commercial renovation Michigan",
    "general contractor Detroit",
    "home renovation near me",
    "kitchen remodel near me",
    "bathroom remodel near me",
    "best home renovation company Michigan",
    "affordable home remodeling Southeast Michigan",
    "home renovation contractor Livonia",
    "home remodeling Troy MI",
    "renovation services Warren MI",
    "home improvement Sterling Heights",
    "remodeling contractor Southfield",
    "renovation company Royal Oak",
    "home renovation Canton MI",
    "cosmetic repair Michigan",
    "drywall repair Southeast Michigan",
    "trim and molding installation Michigan",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Home Renovation Services in Southeast Michigan`,
    description:
      "Expert kitchen remodeling, bathroom remodeling, basement finishing, flooring, tiling, and painting across Southeast Michigan. Free estimates. Call (347) 444-4448.",
    url: "https://esdhomerenovations.com",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "E.S.D. Home Renovations - Southeast Michigan Home Remodeling",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Home Renovation Southeast Michigan`,
    description:
      "Kitchen & bathroom remodeling, basement finishing, flooring & more. Serving Detroit, Dearborn, Ann Arbor & all of Southeast Michigan.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://esdhomerenovations.com",
  },
  other: {
    "geo.region": "US-MI",
    "geo.placename": "Detroit",
    "geo.position": "42.3314;-83.0458",
    ICBM: "42.3314, -83.0458",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const businessSchema = generateLocalBusinessSchema();
  const orgSchema = generateOrganizationSchema();
  const siteSchema = generateWebSiteSchema();

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="geo.region" content="US-MI" />
        <meta name="geo.placename" content="Detroit, Michigan" />
        <meta name="geo.position" content="42.3314;-83.0458" />
        <meta name="ICBM" content="42.3314, -83.0458" />
        <link rel="canonical" href="https://esdhomerenovations.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([businessSchema, orgSchema, siteSchema]),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <FloatingCTA />
        <Footer />
      </body>
    </html>
  );
}
