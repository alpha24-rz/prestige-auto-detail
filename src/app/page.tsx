import { StudioLanding } from "@/components/StudioLanding";
import {
  SITE_URL,
  STUDIO,
  STUDIO_BRANCHES,
  STUDIO_TREATMENTS,
} from "@/data/studio";

function buildAutoRepairJsonLd() {
  const origin = new URL(SITE_URL).origin;
  const toAbsolute = (path: string) =>
    path.startsWith("http") ? path : `${origin}${path}`;

  const hangLekir = STUDIO_BRANCHES[0];
  const alamSutera = STUDIO_BRANCHES[1];

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#organization`,
    name: STUDIO.name,
    alternateName: "P.A.D (Prestige Auto Detailer)",
    description:
      "Studio perawatan dan proteksi cat kendaraan premium sejak 2010 di Hang Lekir (Jakarta Selatan) dan Alam Sutera (Tangerang). Melayani V-KOOL PPF, nano-ceramic coating, paint correction, auto detailing, dan kaca film.",
    url: `${SITE_URL}/`,
    foundingDate: String(STUDIO.foundedYear),
    founder: {
      "@type": "Person",
      name: STUDIO.founderName,
    },
    telephone: "+62-21-7243944",
    logo: toAbsolute(STUDIO.logoSrc),
    image: [toAbsolute(STUDIO.heroImage), toAbsolute(STUDIO.logoSrc)],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Hang Lekir No.25, RT.9/RW.6, Gunung",
      addressLocality: "Kebayoran Baru, Jakarta Selatan",
      addressRegion: "DKI Jakarta",
      postalCode: "12120",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hangLekir.coordinates.latitude,
      longitude: hangLekir.coordinates.longitude,
    },
    hasMap: hangLekir.mapsUrl,
    sameAs: [STUDIO.linktreeUrl, STUDIO.youtubeUrl],
    areaServed: [
      { "@type": "City", name: "Jakarta Selatan" },
      { "@type": "Place", name: "Kebayoran Baru" },
      { "@type": "Place", name: "Alam Sutera" },
      { "@type": "City", name: "Tangerang" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    department: [
      {
        "@type": "AutoRepair",
        name: alamSutera.name,
        description:
          "Studio ekspansi P.A.D di Alam Sutera dengan ruang isolasi khusus pemasangan V-KOOL PPF.",
        telephone: "+62-857-9999-9723",
        hasMap: alamSutera.mapsUrl,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kompleks T8 No. 39B, Jl. Jalur Sutera",
          addressLocality: "Alam Sutera, Tangerang",
          addressRegion: "Banten",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: alamSutera.coordinates.latitude,
          longitude: alamSutera.coordinates.longitude,
        },
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Program Perawatan & Proteksi Kendaraan",
      itemListElement: STUDIO_TREATMENTS.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.tagline,
        },
      })),
    },
  };
}

export default function HomePage() {
  const jsonLd = buildAutoRepairJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudioLanding />
    </>
  );
}
