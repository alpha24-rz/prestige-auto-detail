import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL, STUDIO, STUDIO_BRANCHES } from "@/data/studio";
import "./globals.css";

const playfairDisplay = localFont({
  src: [
    {
      path: "./fonts/playfair-normal.woff2",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "./fonts/playfair-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/jakarta-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const seoTitle =
  "Prestige Auto Detailer | PPF & Coating Hang Lekir & Alsut";
const seoDescription =
  "Prestige Auto Detailer (P.A.D) sejak 2010 di Hang Lekir & Alam Sutera. Spesialis V-KOOL PPF, nano-ceramic coating, paint correction, dan detailing mobil.";

const flagship = STUDIO_BRANCHES[0];

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: seoTitle,
    template: `%s | ${STUDIO.name}`,
  },
  description: seoDescription,
  applicationName: STUDIO.name,
  category: "automotive",
  keywords: [
    "Prestige Auto Detailer",
    "P.A.D Hang Lekir",
    "P.A.D Alam Sutera",
    "salon mobil Hang Lekir",
    "auto detailing Jakarta Selatan",
    "V-KOOL PPF Alam Sutera",
    "PPF mobil mewah Jakarta",
    "nano ceramic coating Jakarta Selatan",
    "paint correction Jakarta",
    "detailing supercar Jakarta",
  ],
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: [{ url: STUDIO.logoSrc, type: "image/jpeg" }],
    apple: [{ url: STUDIO.logoSrc, type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: `${SITE_URL}/`,
    siteName: STUDIO.name,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: `${SITE_URL}${STUDIO.ogPreviewImage}`,
        secureUrl: `${SITE_URL}${STUDIO.ogPreviewImage}`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Tampilan awal website Prestige Auto Detailer (P.A.D) Hang Lekir & Alam Sutera",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [`${SITE_URL}${STUDIO.ogPreviewImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Hang Lekir, Kebayoran Baru, Jakarta Selatan",
    "geo.position": `${flagship.coordinates.latitude};${flagship.coordinates.longitude}`,
    ICBM: `${flagship.coordinates.latitude}, ${flagship.coordinates.longitude}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

