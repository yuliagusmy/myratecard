import type { NicheId, RateCardData, ThemeId } from "@/types/rate-card";

export interface NichePresetMeta {
  id: NicheId;
  label: string;
  recommendedTheme: ThemeId;
  description: string;
}

export const NICHE_PRESETS: NichePresetMeta[] = [
  {
    id: "general",
    label: "Umum / Multi-Niche",
    recommendedTheme: "default",
    description: "Format standar untuk kreator harian, review produk, dan event.",
  },
  {
    id: "creative",
    label: "Kreatif & Eksplorasi Kota",
    recommendedTheme: "neobrutalism",
    description: "Cocok untuk kreator lokal, komunitas, videografer, dan talent brand.",
  },
  {
    id: "beauty",
    label: "Beauty, Skincare & Fashion",
    recommendedTheme: "beauty",
    description: "Paket GRWM, try-on haul, honest review skincare, dan lookbook.",
  },
  {
    id: "food-travel",
    label: "Kuliner, F&B & Travel",
    recommendedTheme: "food",
    description: "Visit cafe/restoran, review menu, staycation villa, dan hidden gems.",
  },
  {
    id: "tech-gaming",
    label: "Tech, Gadget & Gaming",
    recommendedTheme: "tech",
    description: "Hands-on unboxing, review spesifikasi, setup desk, dan live gaming.",
  },
  {
    id: "lifestyle",
    label: "Lifestyle, Sport & Wellness",
    recommendedTheme: "wellness",
    description: "Konten lari, workout, daily routine, dan kolaborasi brand sehat.",
  },
];

const STARTER_TERMS: string[] = [
  "Maksimal 2x revisi minor (di luar pengambilan ulang gambar atau perubahan konsep total).",
  "DP 50% sebelum produksi, pelunasan maksimal H+1 setelah konten tayang.",
  "Estimasi pengerjaan 3-5 hari kerja sejak produk diterima atau jadwal visit disepakati.",
  "Visit di luar area kota utama menyesuaikan biaya transportasi dan akomodasi.",
];

const STARTER_SINGLE_SERVICES: RateCardData["singleServices"] = [
  {
    id: "ig-story",
    name: "IG Story",
    detail: "3 Frame + Tag Akun & Link Stiker",
    price: 100000,
    category: "single",
  },
  {
    id: "ig-feed",
    name: "IG Feed / Carousel",
    detail: "5-6 Slide Foto/Grafis + Copywriting",
    price: 200000,
    category: "single",
  },
  {
    id: "ig-reels",
    name: "IG Reels",
    detail: "Durasi 30-90 detik + Free Mirroring TikTok",
    price: 350000,
    category: "single",
  },
  {
    id: "ig-reels-collab",
    name: "IG Reels Collab",
    detail: "Kolaborasi 2 akun + Free Mirroring TikTok",
    price: 450000,
    category: "single",
  },
  {
    id: "ugc-video",
    name: "UGC Video Only",
    detail: "File video bersih untuk iklan brand, tanpa upload",
    price: 300000,
    category: "single",
  },
];

const STARTER_BUNDLES: RateCardData["bundles"] = [
  {
    id: "paket-hemat",
    name: "Paket Hemat",
    detail: "1 IG Reels Collab + 3 IG Story Link",
    price: 500000,
    normalPrice: 550000,
    category: "bundle",
    badge: "",
    features: ["1 IG Reels (Collab)", "3 IG Story + Link", "Free Mirroring TikTok"],
    includedAddonIds: [],
  },
  {
    id: "paket-lengkap",
    name: "Paket Lengkap",
    detail: "1 IG Reels Collab + 3 IG Story + Pin 30 Hari",
    price: 600000,
    normalPrice: 700000,
    category: "bundle",
    badge: "BEST SELLER",
    features: [
      "1 IG Reels (Collab)",
      "3 IG Story + Link",
      "Pin Reels 30 Hari",
      "Free Mirroring TikTok",
    ],
    includedAddonIds: ["pin-reels"],
  },
  {
    id: "paket-campaign",
    name: "Paket Campaign",
    detail: "2 IG Reels Collab + 6 IG Story",
    price: 950000,
    normalPrice: 1100000,
    category: "bundle",
    badge: "",
    features: ["2 IG Reels (Collab)", "6 IG Story + Link", "Free Mirroring TikTok"],
    includedAddonIds: [],
  },
];

const STARTER_ADDONS: RateCardData["addons"] = [
  {
    id: "pin-reels",
    name: "Pin Reels 30 Hari",
    type: "fixed",
    amount: 150000,
    note: "Video disematkan di bagian atas profil Instagram selama 30 hari.",
  },
  {
    id: "ads-usage",
    name: "Ads Usage Rights 30 Hari",
    type: "percent",
    percent: 50,
    note: "Hak penggunaan konten untuk iklan berbayar (Meta / TikTok Ads) selama 30 hari.",
  },
  {
    id: "eksklusivitas",
    name: "Eksklusivitas 30 Hari",
    type: "percent",
    percent: 30,
    note: "Tidak menerima kerja sama dari brand kompetitor langsung selama 30 hari.",
  },
];

const STARTER_MANAGEMENT = {
  managementTitle: "Social Media Management & Video Editing",
  managementSubtitle:
    "Opsi pendampingan konten rutin bulanan untuk UMKM dan brand lokal yang membutuhkan produksi Reels & TikTok konsisten.",
  managementFootnote:
    "Catatan: Budget saldo iklan Meta Ads atau TikTok Ads dibayarkan terpisah sesuai kebutuhan brand.",
  managementPackages: [
    {
      id: "smm-bulanan",
      name: "Part-Time Bulanan",
      priceRange: "Rp1.250.000 - Rp2.000.000 / bulan",
      badge: "REKOMENDASI",
      summary: "Pendampingan konten rutin dari ideasi, shooting terjadwal, sampai editing siap tayang.",
      deliverables: [
        "Content plan bulanan dan ideasi hook",
        "8-12 video pendek (IG Reels & TikTok)",
        "2x jadwal visit lokasi untuk pengambilan stok footage",
        "Copywriting caption dan jadwal publikasi",
      ],
    },
    {
      id: "smm-editing",
      name: "Remote Video Editing",
      priceRange: "Rp75.000 - Rp125.000 / video",
      badge: "",
      summary: "Cocok untuk tim toko yang sudah merekam footage sendiri dan butuh hasil edit rapi.",
      deliverables: [
        "Editing ritme cepat + subtitle rapi",
        "Color grading dasar & penyesuaian audio",
        "Output vertikal siap upload Reels & TikTok",
      ],
    },
  ],
};

export const DEMO_RATE_CARD: RateCardData = {
  username: "demo",
  theme: "neobrutalism",
  niche: "creative",
  isPublished: true,
  year: "2026",
  creatorName: "Yuliagus M. Yunus",
  creatorRole: "Content Creator & Web Developer",
  location: "Makassar, Indonesia",
  avatarUrl: "/images/demo-profile.jpg",
  about:
    "Kreator lokal Makassar dengan energi 1000% Social Battery yang fokus pada eksplorasi tempat & hidden gems (Makassar, Gowa, Maros, Malino), lifestyle, olahraga outdoor, komunitas, dan teknologi.",
  audienceStrength:
    "Audiens dominan anak muda & warga Makassar-Sulsel yang aktif mencari rekomendasi tempat, kuliner, wisata, dan aktivitas positif.",
  instagramHandle: "@yuliagusmyunus",
  instagramUrl: "https://instagram.com/yuliagusmyunus",
  tiktokHandle: "@miiiieeaayaam",
  tiktokUrl: "https://www.tiktok.com/@miiiieeaayaam",
  tiktokProof: "203K, 141.5K & 130.6K FYP Views (16.9K Likes)",
  threadsFollowers: "600+",
  stableViewsRange: "3.500 - 21.400 views",
  whatsappNumber: "6285341920479",
  email: "yuliagusmy@gmail.com",
  metrics: [
    { id: "m-1", value: "3.320+", label: "Followers Lokal Makassar" },
    { id: "m-2", value: "6.9K+", label: "Median Views / Reels", note: ">200% Rasio Views" },
    { id: "m-3", value: "125K+", label: "Views Review Lokal Makassar" },
    { id: "m-4", value: "2.8M+", label: "Top Viral Reels Views", note: "171K+ Likes & 8.4K+ Shares" },
  ],
  pastCollaborations: [
    "Nakamura Seitai Therapy",
    "Kaku Food",
    "Ramai Villa & Cottage Malino",
    "Yotta Indonesia",
    "Kopi Singga",
    "Mal Ratu Indah (MaRIConnected)",
    "Bumi Berseru Fest (Telkom)",
  ],
  verifiedReels: [
    {
      id: "r-1",
      title: "Viral Collab Reel (Jam 4 Subuh)",
      brand: "Collab @antohud_",
      metric: "2.8M+ Views / 171K+ Likes",
      url: "https://www.instagram.com/reel/Df0fTz-zcCy/",
      category: "Viral Outlier",
    },
    {
      id: "r-2",
      title: "Pantai Underrated Makassar & Kaku Food",
      brand: "Kaku Food Cendrawasih",
      metric: "125K+ IG / 141.5K TikTok",
      url: "https://www.instagram.com/reel/DfKQe8vpLtb/",
      category: "Review Lokal",
    },
    {
      id: "r-3",
      title: "Eksplorasi Wisata & Staycation Malino",
      brand: "Ramai Villa, Cottage & Homestay",
      metric: "203K+ TikTok / 21.4K+ IG",
      url: "https://www.tiktok.com/@ramaivilla_malino/video/7708349969945627922",
      category: "Travel & Stay",
    },
    {
      id: "r-4",
      title: "Makassar City Light Tour Naik Odong-Odong",
      brand: "Eksplorasi Kota Makassar",
      metric: "19K+ IG / 130.6K TikTok",
      url: "https://www.instagram.com/reel/Dd2o0nshNhS/",
      category: "City Exploration",
    },
    {
      id: "r-5",
      title: "Konten Kreatif & Talent YOTTA Indonesia",
      brand: "YOTTA Indonesia",
      metric: "Brand Collab Populer",
      url: "https://www.instagram.com/p/DSbwRRMiQ9s/",
      category: "Brand Talent",
    },
    {
      id: "r-6",
      title: "Intimate Creator Gathering MaRIConnected",
      brand: "Mal Ratu Indah Makassar",
      metric: "Event Collab",
      url: "https://www.instagram.com/reel/DfQmmrgNKXh/",
      category: "Event Coverage",
    },
  ],
  singleServices: [
    {
      id: "ig-story",
      name: "IG Story",
      detail: "3 Frame + Tag & Link",
      price: 75000,
      category: "single",
    },
    {
      id: "ig-feed",
      name: "IG Feed / Carousel",
      detail: "5-6 Slide + Copywriting",
      price: 150000,
      category: "single",
    },
    {
      id: "ig-reels",
      name: "IG Reels",
      detail: "30-90 dtk + Free Mirroring TikTok",
      price: 250000,
      category: "single",
    },
    {
      id: "ig-reels-collab",
      name: "IG Reels Collab",
      detail: "Kolaborasi akun + Free Mirroring TikTok",
      price: 300000,
      category: "single",
    },
    {
      id: "ugc-video",
      name: "UGC Video Only",
      detail: "File bersih untuk brand, tanpa upload",
      price: 200000,
      category: "single",
    },
  ],
  bundles: [
    {
      id: "paket-hemat",
      name: "Paket Hemat",
      detail: "1 IG Reels Collab + 3 IG Story Link",
      price: 350000,
      normalPrice: 375000,
      category: "bundle",
      badge: "",
      features: ["1 IG Reels (Collab)", "3 IG Story Link", "Free Mirroring TikTok"],
      includedAddonIds: [],
    },
    {
      id: "paket-lengkap",
      name: "Paket Lengkap",
      detail: "1 IG Reels Collab + 3 IG Story + Pin 30 Hari",
      price: 425000,
      normalPrice: 475000,
      category: "bundle",
      badge: "BEST SELLER",
      features: [
        "1 IG Reels (Collab)",
        "3 IG Story",
        "Pin Reels 30 Hari",
        "Free Mirroring TikTok",
      ],
      includedAddonIds: ["pin-reels"],
    },
    {
      id: "paket-campaign",
      name: "Paket Campaign",
      detail: "2 IG Reels Collab + 6 IG Story",
      price: 650000,
      normalPrice: 750000,
      category: "bundle",
      badge: "",
      features: ["2 IG Reels (Collab)", "6 IG Story", "Free Mirroring TikTok"],
      includedAddonIds: [],
    },
  ],
  addons: [
    {
      id: "pin-reels",
      name: "Pin Reels 30 Hari",
      type: "fixed",
      amount: 100000,
      note: "Video disematkan di bagian atas profil Instagram selama 30 hari.",
    },
    {
      id: "ads-usage",
      name: "Ads Usage Rights 30 Hari",
      type: "percent",
      percent: 50,
      note: "Hak penggunaan konten untuk iklan berbayar selama 30 hari (dihitung dari tarif layanan/paket).",
    },
    {
      id: "eksklusivitas",
      name: "Eksklusivitas 30 Hari",
      type: "percent",
      percent: 30,
      note: "Tidak menerima kerja sama dari brand kompetitor langsung selama 30 hari.",
    },
  ],
  terms: [
    "Maks. 2x revisi minor (di luar reshoot atau ubah konsep).",
    "DP 50% sebelum produksi, pelunasan maksimal H+1 setelah tayang.",
    "Estimasi pengerjaan 3-5 hari kerja.",
    "Visit luar Kota Makassar (Malino / Maros jauh): menyesuaikan akomodasi & transport.",
  ],
  showManagement: true,
  managementTitle: "Social Media Management & Remote Video Editing",
  managementSubtitle:
    "Untuk UMKM atau brand lokal Makassar yang butuh produksi konten rutin IG Reels, TikTok, dan setup Meta Ads.",
  managementFootnote:
    "Catatan: Budget saldo iklan Meta Ads dibayarkan terpisah sesuai kebutuhan dan target brand.",
  managementPackages: [
    {
      id: "smm-part-time",
      name: "Part-Time Bulanan",
      priceRange: "Rp1.000.000 - Rp1.750.000 / bulan",
      badge: "REKOMENDASI",
      summary:
        "Pendampingan konten rutin untuk UMKM Makassar: dari ideasi, shooting terjadwal, hingga setup Meta Ads dasar.",
      deliverables: [
        "Content plan bulanan & ideasi hook",
        "8-12 video IG Reels + Mirroring TikTok (edit & copywriting)",
        "2-4x visit lokasi per bulan untuk take video",
        "Pelatihan SOP rekam video singkat untuk staf toko",
        "Setup dasar & pemantauan Meta Ads",
      ],
    },
    {
      id: "smm-base-bonus",
      name: "Base + Bonus Performa",
      priceRange: "Rp800.000 - Rp1.200.000 / bulan + Bonus",
      badge: "",
      summary:
        "Skema biaya tetap awal yang lebih ringan dengan insentif berbasis target penjualan atau performa ROAS.",
      deliverables: [
        "8-10 video IG Reels + Mirroring TikTok per bulan",
        "2x visit lokasi per bulan untuk stok footage utama",
        "Content plan & copywriting caption terjadwal",
        "Skema bonus sesuai kesepakatan target penjualan",
      ],
    },
    {
      id: "smm-trial",
      name: "Trial / Per Item",
      priceRange: "Visit Rp150K - Rp250K | Edit Rp50K - Rp75K/video",
      badge: "",
      summary:
        "Opsi uji coba alur kerja selama 1-2 minggu sebelum masuk kontrak bulanan, atau jasa editing video jarak jauh.",
      deliverables: [
        "Visit & take video di lokasi (Rp150K - Rp250K / kedatangan)",
        "Remote video editing dari rekaman staf (Rp50K - Rp75K / video)",
        "Output siap tayang untuk Instagram Reels & TikTok",
      ],
    },
  ],
};

export function createStarterRateCard(params: {
  username: string;
  creatorName: string;
  email?: string;
  avatarUrl?: string;
  niche?: NicheId;
  theme?: ThemeId;
}): RateCardData {
  const niche = params.niche ?? "general";
  const presetMeta = NICHE_PRESETS.find((item) => item.id === niche) ?? NICHE_PRESETS[0];
  const theme = params.theme ?? presetMeta.recommendedTheme;
  const cleanHandle = `@${params.username.replace(/^@+/, "")}`;

  const nicheOverrides: Record<
    NicheId,
    Pick<
      RateCardData,
      "creatorRole" | "about" | "audienceStrength" | "singleServices" | "bundles"
    >
  > = {
    general: {
      creatorRole: "Content Creator & KOL",
      about:
        "Kreator konten yang fokus menghadirkan ulasan jujur, storytelling ringan, dan rekomendasi produk yang relevan untuk audiens harian.",
      audienceStrength:
        "Audiens aktif yang mencari rekomendasi produk, promo, dan pengalaman nyata sebelum membeli.",
      singleServices: STARTER_SINGLE_SERVICES,
      bundles: STARTER_BUNDLES,
    },
    creative: {
      creatorRole: "Content Creator & Creative Talent",
      about:
        "Kreator konten lokal dengan gaya bercerita enerjik untuk eksplorasi tempat, review brand, liputan event, dan kampanye kreatif.",
      audienceStrength:
        "Dominan anak muda dan komunitas kota yang responsif terhadap konten lokal dan kolaborasi brand.",
      singleServices: STARTER_SINGLE_SERVICES,
      bundles: STARTER_BUNDLES,
    },
    beauty: {
      creatorRole: "Beauty, Skincare & Fashion Creator",
      about:
        "Membuat konten honest review skincare, tutorial makeup harian, styling outfit, dan GRWM dengan pencahayaan serta visual yang rapi.",
      audienceStrength:
        "Mayoritas audiens perempuan usia 18-30 tahun yang aktif mencari referensi skincare, kosmetik, dan fashion lokal.",
      singleServices: [
        {
          id: "beauty-story",
          name: "IG Story Try-On",
          detail: "3 Frame pemakaian produk + Tag & Link Shopee/Website",
          price: 125000,
          category: "single",
        },
        {
          id: "beauty-carousel",
          name: "IG Carousel Review / Lookbook",
          detail: "5-6 Slide foto tekstur/styling + copywriting detail",
          price: 250000,
          category: "single",
        },
        {
          id: "beauty-reels",
          name: "GRWM / Honest Review Reels",
          detail: "30-60 detik before-after + Free Mirroring TikTok",
          price: 400000,
          category: "single",
        },
        {
          id: "beauty-ugc",
          name: "UGC Skincare / Fashion Video",
          detail: "Raw & edited clean video untuk aset iklan brand",
          price: 350000,
          category: "single",
        },
      ],
      bundles: [
        {
          id: "beauty-glow-pack",
          name: "Starter Launch Pack",
          detail: "1 Review Reels/TikTok + 3 IG Story Link",
          price: 475000,
          normalPrice: 525000,
          category: "bundle",
          badge: "",
          features: ["1 Video GRWM / Review", "3 IG Story + Link produk", "Free Mirroring TikTok"],
          includedAddonIds: [],
        },
        {
          id: "beauty-signature",
          name: "Signature Campaign",
          detail: "1 Reels Collab + 3 Story + Pin 30 Hari",
          price: 600000,
          normalPrice: 700000,
          category: "bundle",
          badge: "BEST SELLER",
          features: [
            "1 IG Reels Collab",
            "3 IG Story + Link produk",
            "Pin Reels 30 Hari",
            "Free Mirroring TikTok",
          ],
          includedAddonIds: ["pin-reels"],
        },
      ],
    },
    "food-travel": {
      creatorRole: "Foodie & Travel Content Creator",
      about:
        "Mengulas kuliner lokal, kafe estetik, hidden gems wisata, dan pengalaman staycation dengan pengambilan gambar makanan yang menggugah selera.",
      audienceStrength:
        "Audiens lokal dan pelancong akhir pekan yang sering menyimpan (save) rekomendasi tempat makan dan penginapan.",
      singleServices: [
        {
          id: "food-story",
          name: "IG Story Visit & Menu",
          detail: "3-4 Frame suasana tempat & menu + lokasi/link",
          price: 100000,
          category: "single",
        },
        {
          id: "food-reels",
          name: "Food / Place Review Reels",
          detail: "Visit lokasi + review 3-5 menu + Free Mirroring TikTok",
          price: 350000,
          category: "single",
        },
        {
          id: "food-collab",
          name: "Grand Opening / Collab Reels",
          detail: "Reels Collab + highlight promo pembukaan outlet",
          price: 450000,
          category: "single",
        },
        {
          id: "travel-stay",
          name: "Staycation / Villa Showcase",
          detail: "Room tour lengkap + fasilitas + rekomendasi itinerary",
          price: 650000,
          category: "single",
        },
      ],
      bundles: [
        {
          id: "food-visit-pack",
          name: "Paket Visit Outlet",
          detail: "1 Reels Review + 3 IG Story Lokasi",
          price: 425000,
          normalPrice: 450000,
          category: "bundle",
          badge: "",
          features: ["Visit langsung ke lokasi", "1 IG Reels + Mirroring TikTok", "3 IG Story + Map Tag"],
          includedAddonIds: [],
        },
        {
          id: "food-grand-opening",
          name: "Paket Grand Opening",
          detail: "1 Reels Collab + 4 Story + Pin 30 Hari",
          price: 575000,
          normalPrice: 675000,
          category: "bundle",
          badge: "BEST SELLER",
          features: [
            "1 IG Reels Collab",
            "4 IG Story Highlight Promo",
            "Pin Reels 30 Hari",
            "Free Mirroring TikTok",
          ],
          includedAddonIds: ["pin-reels"],
        },
      ],
    },
    "tech-gaming": {
      creatorRole: "Tech, Gadget & Gaming Creator",
      about:
        "Membahas gadget harian, periferal setup, aplikasi produktivitas, hingga game dengan penyampaian teknis yang jelas dan praktis.",
      audienceStrength:
        "Audiens tech-savvy usia 18-35 tahun yang membandingkan spesifikasi dan performa sebelum checkout.",
      singleServices: [
        {
          id: "tech-story",
          name: "IG Story / Short Mention",
          detail: "3 Frame highlight fitur utama + link pembelian",
          price: 150000,
          category: "single",
        },
        {
          id: "tech-short",
          name: "Unboxing & Hands-On Short/Reels",
          detail: "60-90 detik test fitur + Mirroring TikTok/Shorts",
          price: 450000,
          category: "single",
        },
        {
          id: "tech-deep",
          name: "Dedicated Review Video",
          detail: "Ulasan mendalam kelebihan, pengujian real-world, dan kesimpulan",
          price: 850000,
          category: "single",
        },
        {
          id: "tech-ugc",
          name: "UGC Product Demo (B-Roll + VO)",
          detail: "Video demo bersih 4K untuk materi iklan brand",
          price: 500000,
          category: "single",
        },
      ],
      bundles: [
        {
          id: "tech-launch",
          name: "Product Launch Pack",
          detail: "1 Hands-On Reels + 3 Story + Link Bio 14 Hari",
          price: 550000,
          normalPrice: 600000,
          category: "bundle",
          badge: "BEST SELLER",
          features: [
            "1 Video Hands-On (IG + TikTok)",
            "3 IG Story + Link produk",
            "Link produk di bio selama 14 hari",
          ],
          includedAddonIds: [],
        },
      ],
    },
    lifestyle: {
      creatorRole: "Lifestyle, Sport & Wellness Creator",
      about:
        "Berbagi keseharian aktif, olahraga lari/gym, kebiasaan sehat, dan ulasan perlengkapan olahraga dengan pendekatan autentik.",
      audienceStrength:
        "Komunitas gaya hidup aktif yang rutin mencari perlengkapan olahraga, nutrisi, dan aktivitas akhir pekan.",
      singleServices: [
        {
          id: "life-story",
          name: "IG Story Daily Routine",
          detail: "3 Frame integrasi produk dalam rutinitas harian + link",
          price: 125000,
          category: "single",
        },
        {
          id: "life-reels",
          name: "Active Lifestyle Reels",
          detail: "30-60 detik pemakaian real saat aktivitas + Mirroring TikTok",
          price: 350000,
          category: "single",
        },
        {
          id: "life-event",
          name: "Race / Community Event Coverage",
          detail: "Kehadiran event + 1 Reels recap + 4 IG Story",
          price: 550000,
          category: "single",
        },
      ],
      bundles: [
        {
          id: "life-bundle",
          name: "Paket Rutinitas Sehat",
          detail: "1 Reels Collab + 3 IG Story + Pin 30 Hari",
          price: 525000,
          normalPrice: 600000,
          category: "bundle",
          badge: "BEST SELLER",
          features: ["1 IG Reels Collab", "3 IG Story + Link", "Pin Reels 30 Hari", "Free Mirroring TikTok"],
          includedAddonIds: ["pin-reels"],
        },
      ],
    },
  };

  const picked = nicheOverrides[niche];

  return {
    username: params.username,
    theme,
    niche,
    isPublished: true,
    year: String(new Date().getFullYear()),
    creatorName: params.creatorName || "Nama Kreator",
    creatorRole: picked.creatorRole,
    location: "Indonesia",
    avatarUrl: params.avatarUrl || "",
    about: picked.about,
    audienceStrength: picked.audienceStrength,
    instagramHandle: cleanHandle,
    instagramUrl: `https://instagram.com/${params.username}`,
    tiktokHandle: cleanHandle,
    tiktokUrl: `https://www.tiktok.com/@${params.username}`,
    tiktokProof: "",
    threadsFollowers: "",
    stableViewsRange: "",
    whatsappNumber: "",
    email: params.email || "",
    metrics: [
      { id: "m-1", value: "5.0K+", label: "Followers Instagram", note: "" },
      { id: "m-2", value: "4.5K+", label: "Rata-rata Views / Reels", note: "" },
      { id: "m-3", value: "5.2%", label: "Engagement Rate", note: "" },
      { id: "m-4", value: "80K+", label: "Top Video Views", note: "" },
    ],
    pastCollaborations: [],
    verifiedReels: [],
    singleServices: picked.singleServices,
    bundles: picked.bundles,
    addons: STARTER_ADDONS,
    terms: STARTER_TERMS,
    showManagement: false,
    managementTitle: STARTER_MANAGEMENT.managementTitle,
    managementSubtitle: STARTER_MANAGEMENT.managementSubtitle,
    managementFootnote: STARTER_MANAGEMENT.managementFootnote,
    managementPackages: STARTER_MANAGEMENT.managementPackages,
  };
}
