import { Metadata } from "next";
import { COMPANY } from "./constants";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}

const SITE_URL = "https://esdhomerenovations.com";

export function generatePageMetadata({
  title,
  description,
  path,
  image,
  keywords,
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    keywords: keywords || [],
    openGraph: {
      title: `${title} | ${COMPANY.name}`,
      description,
      url: `${SITE_URL}${path}`,
      siteName: COMPANY.name,
      images: [
        {
          url: image || `${SITE_URL}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${COMPANY.name} - ${title}`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${COMPANY.name}`,
      description,
    },
    alternates: {
      canonical: `${SITE_URL}${path}`,
    },
  };
}
