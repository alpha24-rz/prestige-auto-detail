export type TreatmentCategory = "proteksi" | "koreksi" | "kabin";

export interface StudioTreatment {
  index: string;
  title: string;
  shortTitle: string;
  reservationValue: string;
  category: TreatmentCategory;
  categoryLabel: string;
  tagline: string;
  highlights: readonly string[];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: string;
  featured?: boolean;
  keywords: string;
}

export interface StudioBranch {
  id: "hang-lekir" | "alam-sutera";
  badge: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  mapsUrl: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const RAW_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://prestige-auto-detail-sooty.vercel.app"
).replace(/\/+$/, "");

export const SITE_URL = `${RAW_SITE_URL}${BASE_PATH}`;

export const STUDIO = {
  name: "Prestige Auto Detailer",
  shortCode: "P.A.D",
  watermark: "PRESTIGE",
  tagline: "V-KOOL PPF, Nano-Ceramic Coating & Detailing",
  foundedYear: 2010,
  founderName: "Dwi Jayanto",
  siteUrl: SITE_URL,
  logoSrc: `${BASE_PATH}/images/pad-logo.jpg`,
  emblemSrc: `${BASE_PATH}/images/pad-emblem.jpg`,
  ogPreviewImage: `${BASE_PATH}/images/og-preview.jpg`,
  heroImage: `${BASE_PATH}/images/hero-gt3.jpg`,
  missionImage: `${BASE_PATH}/images/paint-correction.jpg`,
  footerHorizonImage: `${BASE_PATH}/images/ppf-isolation.jpg`,
  whatsappNumber: "6285799999723",
  whatsappDisplay: "0857-9999-9723",
  whatsappBaseUrl: "https://wa.me/6285799999723",
  landlineDisplay: "+62 21 7243944",
  landlineHref: "tel:+62217243944",
  linktreeUrl: "https://linktr.ee/PrestigeAutoDetailer",
  youtubeUrl: "https://www.youtube.com/channel/UCdQJjwK0AOGD635QT1GWcHw",
  hoursSummary: "Senin - Sabtu, 09.00 - 18.00 WIB",
} as const;

export const STUDIO_METRICS = [
  { value: "2010", label: "Tahun Berdiri" },
  { value: "2", label: "Studio Resmi" },
  { value: "V-KOOL", label: "Authorized PPF" },
] as const;

export const STUDIO_PILLARS = [
  {
    index: "01",
    title: "Ruang Isolasi PPF",
    description: "Pemasangan V-KOOL PPF di ruang steril khusus bebas debu.",
  },
  {
    index: "02",
    title: "Nano-Ceramic Sejak 2012",
    description: "Perlindungan kilap jangka panjang dengan persiapan cat terukur.",
  },
  {
    index: "03",
    title: "Standar Kolektor",
    description: "Dipercaya pemilik mobil mewah, sportscar, dan supercar.",
  },
] as const;

export const TREATMENT_TABS: ReadonlyArray<{
  id: string;
  key: "semua" | TreatmentCategory;
  label: string;
}> = [
  { id: "tab-semua", key: "semua", label: "Semua" },
  { id: "tab-proteksi", key: "proteksi", label: "Proteksi" },
  { id: "tab-koreksi", key: "koreksi", label: "Koreksi" },
  { id: "tab-kabin", key: "kabin", label: "Kabin" },
];

export const STUDIO_TREATMENTS: readonly StudioTreatment[] = [
  {
    index: "01",
    title: "V-KOOL Paint Protection Film",
    shortTitle: "V-KOOL PPF",
    reservationValue: "V-KOOL Paint Protection Film (PPF)",
    category: "proteksi",
    categoryLabel: "Proteksi Cat",
    tagline:
      "Lapisan film pelindung cat resmi di ruang isolasi khusus untuk melindungi bodi dari kerikil dan baret.",
    highlights: ["Ruang Isolasi Khusus", "Front / Full Body", "Authorized Dealer"],
    imageSrc: `${BASE_PATH}/images/ppf-isolation.jpg`,
    imageAlt: "Visual editorial ruang isolasi pemasangan V-KOOL Paint Protection Film",
    imageWidth: 1600,
    imageHeight: 675,
    imagePosition: "center center",
    featured: true,
    keywords: "ppf paint protection film vkool v-kool pelindung cat anti baret",
  },
  {
    index: "02",
    title: "Nano-Ceramic Coating",
    shortTitle: "Nano-Ceramic Coating",
    reservationValue: "Nano-Ceramic Coating",
    category: "proteksi",
    categoryLabel: "Proteksi Cat",
    tagline:
      "Layanan andalan sejak 2012 untuk menjaga kedalaman kilap, kejernihan warna, dan efek hidrofobik.",
    highlights: ["Efek Hidrofobik", "Perlindungan UV"],
    imageSrc: `${BASE_PATH}/images/ceramic-beading.jpg`,
    imageAlt: "Visual editorial butiran air hidrofobik pada cat berlapis nano-ceramic coating",
    imageWidth: 1400,
    imageHeight: 2100,
    imagePosition: "center 52%",
    keywords: "nano ceramic coating hidrofobik kilap proteksi cat pernis",
  },
  {
    index: "03",
    title: "Paint Correction",
    shortTitle: "Paint Correction",
    reservationValue: "Paint Correction",
    category: "koreksi",
    categoryLabel: "Koreksi Cat",
    tagline:
      "Poles multi-tahap terukur untuk mengangkat swirl mark, baret halus, dan mengembalikan pantulan cat.",
    highlights: ["Koreksi Swirl Mark", "Refleksi Jernih"],
    imageSrc: `${BASE_PATH}/images/heritage-911.jpg`,
    imageAlt: "Visual editorial kilap cat gelap hasil paint correction",
    imageWidth: 1400,
    imageHeight: 2489,
    imagePosition: "center 64%",
    keywords: "paint correction poles mobil baret halus swirl mark hologram",
  },
  {
    index: "04",
    title: "Auto Detailing",
    shortTitle: "Auto Detailing",
    reservationValue: "Auto Detailing & Interior Deep Cleaning",
    category: "koreksi",
    categoryLabel: "Detailing",
    tagline:
      "Perawatan menyeluruh eksterior, velg, ruang mesin, hingga kabin agar kembali segar berstandar showroom.",
    highlights: ["Eksterior & Velg", "Interior Deep Clean"],
    imageSrc: `${BASE_PATH}/images/detailing-wash.jpg`,
    imageAlt: "Visual editorial proses detailing eksterior dan velg mobil sport",
    imageWidth: 1400,
    imageHeight: 1400,
    imagePosition: "center center",
    keywords: "auto detailing salon mobil interior deep cleaning velg mesin",
  },
  {
    index: "05",
    title: "Kaca Film & Kabin",
    shortTitle: "Kaca Film & Kabin",
    reservationValue: "Pemasangan Kaca Film & Perawatan Kabin",
    category: "kabin",
    categoryLabel: "Kabin & Kaca",
    tagline:
      "Pemasangan kaca film penolak panas serta perawatan jok kulit untuk kenyamanan dan privasi kabin.",
    highlights: ["Tolak Panas & UV", "Perawatan Kulit"],
    imageSrc: `${BASE_PATH}/images/interior-rolls.jpg`,
    imageAlt: "Visual editorial kabin kulit mewah terawat untuk layanan kaca film dan interior",
    imageWidth: 1400,
    imageHeight: 935,
    imagePosition: "center center",
    keywords: "kaca film window film kabin kulit interior proteksi panas uv",
  },
];

export const STUDIO_BRANCHES: readonly StudioBranch[] = [
  {
    id: "hang-lekir",
    badge: "Flagship · Sejak 2010",
    name: "P.A.D Hang Lekir",
    city: "Kebayoran Baru, Jakarta Selatan",
    address: "Jl. Hang Lekir No.25, Gunung, Kebayoran Baru, Jakarta Selatan 12120",
    hours: "Senin - Sabtu, 09.00 - 18.00 WIB",
    mapsUrl: "https://goo.gl/maps/w4hgseCc2EZUXrx16",
    coordinates: {
      latitude: -6.2319468,
      longitude: 106.7946384,
    },
    imageSrc: `${BASE_PATH}/images/paint-correction.jpg`,
    imageAlt: "Visual editorial studio perawatan mobil mewah untuk P.A.D Hang Lekir",
    imageWidth: 1600,
    imageHeight: 1067,
    imagePosition: "center 56%",
  },
  {
    id: "alam-sutera",
    badge: "Authorized V-KOOL PPF",
    name: "P.A.D Alam Sutera",
    city: "Alam Sutera, Tangerang",
    address: "Kompleks T8 No. 39B, Jl. Jalur Sutera, Alam Sutera (dekat Living World)",
    hours: "Senin - Sabtu · Ruang Isolasi PPF",
    mapsUrl: "https://goo.gl/maps/T3xbV436njmq18cc7",
    coordinates: {
      latitude: -6.2385912,
      longitude: 106.6487636,
    },
    imageSrc: `${BASE_PATH}/images/ppf-isolation.jpg`,
    imageAlt: "Visual editorial ruang isolasi V-KOOL PPF untuk P.A.D Alam Sutera",
    imageWidth: 1600,
    imageHeight: 675,
    imagePosition: "center center",
  },
];

export const RESERVATION_SERVICES = [
  "V-KOOL Paint Protection Film (PPF)",
  "Nano-Ceramic Coating",
  "Paint Correction",
  "Auto Detailing & Interior Deep Cleaning",
  "Pemasangan Kaca Film & Perawatan Kabin",
  "Konsultasi Kondisi Cat & Estimasi",
] as const;

export const RESERVATION_DAYS = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
] as const;

export const RESERVATION_SLOTS = [
  "Sesi Pagi (09.00 - 12.00 WIB)",
  "Sesi Siang (12.00 - 15.00 WIB)",
  "Sesi Sore (15.00 - 18.00 WIB)",
] as const;
