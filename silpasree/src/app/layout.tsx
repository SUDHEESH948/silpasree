import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Silpasree Engineers & Constructions | Traditional Kerala & Nalukettu Homes in Wayanad",
    template: "%s | Silpasree Engineers & Constructions",
  },
  description:
    "Established in 1985 in Meenangadi, Wayanad, Kerala. Specialists in traditional Kerala home construction, Nalukettu architecture, residential and commercial buildings, and structural engineering.",
  keywords: [
    "Silpasree Engineers and Constructions",
    "Wayanad construction company",
    "Traditional Kerala homes",
    "Nalukettu homes Wayanad",
    "Kerala architecture",
    "Meenangadi builders",
    "Structural engineering Wayanad",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Silpasree Engineers and Constructions",
    title:
      "Silpasree Engineers & Constructions | Building Dreams. Preserving Traditions.",
    description:
      "Trusted construction company in Wayanad, Kerala since 1985. Traditional Kerala homes, Nalukettu architecture, and modern structural engineering.",
    images: [
      {
        url: "/image1.png",
        width: 1200,
        height: 800,
        alt: "Silpasree Engineers and Constructions Traditional Kerala Nalukettu",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Silpasree Engineers and Constructions",
  description:
    "Established in 1985, Silpasree Engineers and Constructions specializes in traditional Kerala home construction, Nalukettu architecture, residential and commercial buildings, and structural engineering in Wayanad, Kerala.",
  foundingDate: "1985",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/image1.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Meenangadi Post",
    addressLocality: "Wayanad",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: "Wayanad, Kerala",
  sameAs: [
    "https://www.instagram.com/p/DeMIDyrn_10/?cnvx=MW83OGhhbnpxcjNrNQ==",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${cormorant.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <a
          className="floating-instagram"
          href="https://www.instagram.com/p/DeMIDyrn_10/?cnvx=MW83OGhhbnpxcjNrNQ=="
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Silpasree on Instagram"
          title="Instagram"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </body>
    </html>
  );
}
