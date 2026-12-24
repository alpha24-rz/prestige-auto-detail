export type TreatmentCategory = "proteksi" | "koreksi" | "kabin";

export interface StudioTreatment {
  index: string;
  title: string;
  shortTitle: string;
  reservationValue: string;
  category: TreatmentCategory;
  categoryLabel: string;
  summary: string;
  processPoints: readonly string[];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: string;
  imageCaption: string;
  keywords: string;
}

export interface StudioBranch {
  id: "hang-lekir" | "alam-sutera";
  badge: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  hoursNote: string;
  highlight: string;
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
  process.env.NEXT_PUBLIC_SITE_URL || "https://prestige-auto-detailer.vercel.app"
).replace(/\/+$/, "");

export const SITE_URL = `${RAW_SITE_URL}${BASE_PATH}`;

export const STUDIO = {
  name: "Prestige Auto Detailer",
  shortCode: "P.A.D",
  tagline: "Coating, Detailing, PPF & Paint Correction",
  foundedYear: 2010,
  founderName: "Dwi Jayanto",
  siteUrl: SITE_URL,
  logoSrc: `${BASE_PATH}/images/pad-logo.jpg`,
  heroImage: `${BASE_PATH}/images/hero-gt3.jpg`,
  heritageImage: `${BASE_PATH}/images/heritage-911.jpg`,
  whatsappNumber: "6285799999723",
  whatsappDisplay: "0857-9999-9723",
  whatsappBaseUrl: "https://wa.me/6285799999723",
  landlineDisplay: "+62 21 7243944",
  landlineHref: "tel:+62217243944",
  linktreeUrl: "https://linktr.ee/PrestigeAutoDetailer",
  youtubeUrl: "https://www.youtube.com/channel/UCdQJjwK0AOGD635QT1GWcHw",
  hoursSummary: "Senin - Sabtu, 09.00 - 18.00 WIB",
} as const;

export const TREATMENT_TABS: ReadonlyArray<{
  id: string;
  key: "semua" | TreatmentCategory;
  label: string;
}> = [
  { id: "tab-semua", key: "semua", label: "Semua" },
  { id: "tab-proteksi", key: "proteksi", label: "Proteksi Cat" },
  { id: "tab-koreksi", key: "koreksi", label: "Koreksi" },
  { id: "tab-kabin", key: "kabin", label: "Kabin & Kaca" },
];

export const STUDIO_TREATMENTS: readonly StudioTreatment[] = [
  {
    index: "01",
    title: "V-KOOL Paint Protection Film (PPF)",
    shortTitle: "V-KOOL PPF",
    reservationValue: "V-KOOL Paint Protection Film (PPF)",
    category: "proteksi",
    categoryLabel: "Proteksi Cat",
    summary:
      "Pemasangan lapisan film pelindung cat resmi bekerja sama dengan V-KOOL PPF di dalam ruang isolasi khusus agar hasil bebas debu, presisi, dan melindungi bodi dari kerikil serta goresan halus.",
    processPoints: [
      "Pemasangan pada ruang isolasi tertutup untuk menjaga sterilitas permukaan panel",
      "Perlindungan maksimal bagi kendaraan harian kelas premium, sportscar, hingga supercar",
      "Konsultasi cakupan panel (front package atau full body) sebelum pengerjaan dimulai",
    ],
    imageSrc: `${BASE_PATH}/images/ppf-isolation.jpg`,
    imageAlt: "Ilustrasi editorial ruang isolasi pemasangan Paint Protection Film untuk mobil sport gelap",
    imageWidth: 1600,
    imageHeight: 675,
    imagePosition: "center center",
    imageCaption: "Visual editorial ruang isolasi pemasangan PPF",
    keywords: "ppf paint protection film vkool v-kool pelindung cat anti baret",
  },
  {
    index: "02",
    title: "Nano-Ceramic Coating",
    shortTitle: "Nano-Ceramic Coating",
    reservationValue: "Nano-Ceramic Coating",
    category: "proteksi",
    categoryLabel: "Proteksi Cat",
    summary:
      "Perlindungan lapisan nano-ceramic yang telah menjadi layanan andalan Prestige Auto Detailer sejak 2012 untuk menjaga kejernihan warna, kedalaman kilap, serta efek hidrofobik pada cat kendaraan.",
    processPoints: [
      "Persiapan permukaan menyeluruh melalui dekontaminasi dan koreksi cat sebelum pelapisan",
      "Membantu melindungi lapisan pernis dari paparan sinar UV, noda air, dan kontaminasi jalan",
      "Panduan perawatan pencucian pasca-coating agar karakter kilap tetap terjaga",
    ],
    imageSrc: `${BASE_PATH}/images/ceramic-beading.jpg`,
    imageAlt: "Ilustrasi editorial butiran air hidrofobik di atas permukaan kap mesin mobil sport berlapis ceramic coating",
    imageWidth: 1400,
    imageHeight: 2100,
    imagePosition: "center 52%",
    imageCaption: "Visual editorial karakter hidrofobik nano-ceramic coating",
    keywords: "nano ceramic coating hidrofobik kilap proteksi cat pernis",
  },
  {
    index: "03",
    title: "Paint Correction",
    shortTitle: "Paint Correction",
    reservationValue: "Paint Correction",
    category: "koreksi",
    categoryLabel: "Koreksi Cat",
    summary:
      "Tahapan poles multi-langkah yang terukur untuk mengurangi swirl mark, baret halus, oksidasi, dan hologram sehingga pantulan permukaan cat kembali dalam serta jernih.",
    processPoints: [
      "Inspeksi kondisi permukaan dan ketebalan pernis sebelum menentukan tahapan poles",
      "Kombinasi pad dan compound sesuai karakter cat pabrikan Eropa, Jepang, maupun eksotis",
      "Tahap finishing untuk menghadirkan kejernihan refleksi tanpa mengorbankan keamanan pernis",
    ],
    imageSrc: `${BASE_PATH}/images/paint-correction.jpg`,
    imageAlt: "Ilustrasi editorial kilap pantulan cat merah supercar di dalam studio bersih",
    imageWidth: 1600,
    imageHeight: 1067,
    imagePosition: "center 56%",
    imageCaption: "Visual editorial kejernihan refleksi pasca paint correction",
    keywords: "paint correction poles mobil baret halus swirl mark hologram",
  },
  {
    index: "04",
    title: "Auto Detailing & Interior Deep Cleaning",
    shortTitle: "Auto Detailing",
    reservationValue: "Auto Detailing & Interior Deep Cleaning",
    category: "koreksi",
    categoryLabel: "Detailing Menyeluruh",
    summary:
      "Perawatan mendetail untuk seluruh area eksterior, velg, celah panel, ruang mesin, hingga pembersihan mendalam kabin kulit dan trim agar kendaraan kembali segar seperti standar showroom.",
    processPoints: [
      "Pencucian aman menggunakan teknik minim gesekan dan pembersihan detail velg serta kaliper",
      "Pembersihan serta pengkondisian jok kulit, panel trim, dan karpet kabin secara teliti",
      "Pemeriksaan akhir di bawah pencahayaan studio sebelum kendaraan diserahkan kembali",
    ],
    imageSrc: `${BASE_PATH}/images/detailing-wash.jpg`,
    imageAlt: "Ilustrasi editorial pencucian detailing busa lembut pada mobil sport hitam di dalam studio",
    imageWidth: 1400,
    imageHeight: 1400,
    imagePosition: "center center",
    imageCaption: "Visual editorial proses snow-foam detailing eksterior & velg",
    keywords: "auto detailing salon mobil interior deep cleaning jok kulit velg",
  },
  {
    index: "05",
    title: "Pemasangan Kaca Film & Perawatan Kabin",
    shortTitle: "Kaca Film & Kabin",
    reservationValue: "Pemasangan Kaca Film & Perawatan Kabin",
    category: "kabin",
    categoryLabel: "Kabin & Kaca",
    summary:
      "Pemasangan kaca film berkualitas dan perawatan menyeluruh interior untuk menunjang kenyamanan suhu kabin, privasi berkendara, serta perlindungan material kulit dari panas matahari.",
    processPoints: [
      "Pemilihan tingkat kegelapan dan penolakan panas sesuai kebutuhan visibilitas pengemudi",
      "Pemasangan rapi di area tertutup untuk meminimalkan gelembung dan partikel debu",
      "Dapat dikombinasikan dengan interior deep cleaning atau paket proteksi eksterior",
    ],
    imageSrc: `${BASE_PATH}/images/interior-rolls.jpg`,
    imageAlt: "Ilustrasi editorial kabin kulit mewah hitam dan oranye dengan lingkar kemudi terawat",
    imageWidth: 1400,
    imageHeight: 935,
    imagePosition: "center center",
    imageCaption: "Visual editorial perawatan kabin kulit & perlindungan kaca",
    keywords: "kaca film window film kabin kulit interior proteksi panas uv",
  },
];

export const HERITAGE_PILLARS = [
  {
    index: "01",
    title: "Berdiri Sejak 2010",
    description:
      "Dirintis oleh Dwi Jayanto di Hang Lekir dari kecintaan pada otomotif dan standar pengerjaan presisi, berkembang lewat rekomendasi pemilik kendaraan.",
  },
  {
    index: "02",
    title: "Mitra Resmi V-KOOL PPF",
    description:
      "Bekerja sama dengan V-KOOL Indonesia dan dilengkapi ruang isolasi khusus pemasangan Paint Protection Film di cabang Alam Sutera.",
  },
  {
    index: "03",
    title: "Dipercaya Kolektor & Media",
    description:
      "Kerap dipercaya menangani mobil mewah, sportscar, hingga supercar serta telah diulas media otomotif nasional seperti GridOto dan OtoDriver.",
  },
] as const;

export const STUDIO_BRANCHES: readonly StudioBranch[] = [
  {
    id: "hang-lekir",
    badge: "Flagship Studio · Sejak 2010",
    name: "P.A.D Hang Lekir",
    city: "Kebayoran Baru, Jakarta Selatan",
    address:
      "Jl. Hang Lekir No.25, RT.9/RW.6, Gunung, Kec. Kebayoran Baru, Kota Jakarta Selatan, DKI Jakarta 12120",
    hours: "Senin - Sabtu, 09.00 - 18.00 WIB",
    hoursNote: "Minggu tutup. Disarankan reservasi jadwal sebelum kedatangan.",
    highlight:
      "Studio pertama Prestige Auto Detailer di kawasan Hang Lekir, melayani auto detailing, paint correction, nano-ceramic coating, dan proteksi bodi kendaraan.",
    mapsUrl: "https://goo.gl/maps/w4hgseCc2EZUXrx16",
    coordinates: {
      latitude: -6.2319468,
      longitude: 106.7946384,
    },
    imageSrc: `${BASE_PATH}/images/paint-correction.jpg`,
    imageAlt: "Visual editorial layanan perawatan mobil mewah untuk studio P.A.D Hang Lekir Jakarta Selatan",
    imageWidth: 1600,
    imageHeight: 1067,
    imagePosition: "center 58%",
  },
  {
    id: "alam-sutera",
    badge: "Authorized V-KOOL PPF Dealer",
    name: "P.A.D Alam Sutera",
    city: "Alam Sutera, Tangerang",
    address:
      "Kompleks T8 No. 39B, Jl. Jalur Sutera, Alam Sutera, Tangerang (dekat Mall Living World)",
    hours: "Senin - Sabtu (konfirmasi sesi via resepsionis)",
    hoursNote: "Dilengkapi ruang isolasi khusus untuk pemasangan V-KOOL PPF.",
    highlight:
      "Studio ekspansi di kawasan Alam Sutera yang menghadirkan ruang isolasi pemasangan Paint Protection Film, kaca film, coating, dan detailing lengkap.",
    mapsUrl: "https://goo.gl/maps/T3xbV436njmq18cc7",
    coordinates: {
      latitude: -6.2385912,
      longitude: 106.6487636,
    },
    imageSrc: `${BASE_PATH}/images/ppf-isolation.jpg`,
    imageAlt: "Visual editorial ruang isolasi Paint Protection Film untuk studio P.A.D Alam Sutera Tangerang",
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
  "Konsultasi Kondisi Cat & Estimasi Paket",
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

