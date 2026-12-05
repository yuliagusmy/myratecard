import { z } from "zod";

export const THEME_IDS = [
  "default",
  "neobrutalism",
  "swiss",
  "noir",
  "beauty",
  "pop",
  "tech",
  "food",
  "matcha",
  "wellness",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const NICHE_IDS = [
  "general",
  "beauty",
  "food-travel",
  "tech-gaming",
  "lifestyle",
  "creative",
] as const;

export type NicheId = (typeof NICHE_IDS)[number];

export const RESERVED_USERNAMES = new Set([
  "api",
  "auth",
  "login",
  "logout",
  "signin",
  "sign-in",
  "signup",
  "sign-up",
  "register",
  "dashboard",
  "admin",
  "settings",
  "profile",
  "demo",
  "privacy",
  "terms",
  "about",
  "pricing",
  "contact",
  "help",
  "support",
  "uploads",
  "static",
  "assets",
  "images",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "print",
  "app",
  "www",
]);

export const USERNAME_REGEX = /^[a-z0-9](?:[a-z0-9._-]{1,28}[a-z0-9])?$/;

function isSafeHttpUrl(val: string): boolean {
  try {
    const parsed = new URL(val);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isSafeAvatarUrl(val: string): boolean {
  if (!val) return true;
  if (/^\/api\/uploads\/[a-z0-9-]+\.(jpg|png|webp)$/i.test(val)) {
    return true;
  }
  if (val.startsWith("/images/") && !val.includes("..") && !val.includes("\\")) {
    return true;
  }
  return isSafeHttpUrl(val);
}

function isSafeSocialInput(val: string): boolean {
  if (!val) return true;
  return !/^(javascript|data|vbscript):/i.test(val);
}

export const rateCardMetricSchema = z.object({
  id: z.string().min(1).max(60),
  value: z.string().trim().min(1, "Nilai metrik wajib diisi").max(40),
  label: z.string().trim().min(1, "Label metrik wajib diisi").max(80),
  note: z.string().trim().max(80).optional(),
});

export const verifiedReelSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().trim().min(1).max(120),
  brand: z.string().trim().min(1).max(80),
  metric: z.string().trim().min(1).max(60),
  url: z
    .string()
    .trim()
    .max(300)
    .refine(isSafeHttpUrl, "URL konten harus diawali https:// atau http://"),
  category: z.string().trim().max(40).default("Konten"),
});

export const rateCardServiceSchema = z.object({
  id: z.string().min(1).max(60),
  name: z.string().trim().min(1, "Nama layanan wajib diisi").max(100),
  detail: z.string().trim().max(200).default(""),
  price: z.coerce.number().int().min(0).max(1_000_000_000),
  normalPrice: z.coerce.number().int().min(0).max(1_000_000_000).optional(),
  category: z.enum(["single", "bundle"]),
  badge: z.string().trim().max(32).optional(),
  features: z.array(z.string().trim().min(1).max(140)).max(12).optional(),
  includedAddonIds: z.array(z.string().max(60)).max(10).optional(),
});

export const rateCardAddonSchema = z.object({
  id: z.string().min(1).max(60),
  name: z.string().trim().min(1, "Nama add-on wajib diisi").max(100),
  type: z.enum(["fixed", "percent"]),
  amount: z.coerce.number().int().min(0).max(1_000_000_000).optional(),
  percent: z.coerce.number().int().min(0).max(500).optional(),
  note: z.string().trim().max(240).default(""),
});

export const rateCardManagementPackageSchema = z.object({
  id: z.string().min(1).max(60),
  name: z.string().trim().min(1).max(100),
  priceRange: z.string().trim().min(1).max(120),
  badge: z.string().trim().max(32).optional(),
  summary: z.string().trim().max(300).default(""),
  deliverables: z.array(z.string().trim().min(1).max(160)).max(12).default([]),
});

export const rateCardPayloadSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Username minimal 3 karakter")
    .max(30, "Username maksimal 30 karakter")
    .regex(
      USERNAME_REGEX,
      "Gunakan huruf kecil, angka, titik, garis bawah, atau tanda hubung (tanpa spasi)"
    )
    .refine((val) => !RESERVED_USERNAMES.has(val), {
      message: "Username ini dicadangkan oleh sistem, silakan pilih nama lain",
    }),
  theme: z.enum(THEME_IDS).default("default"),
  niche: z.enum(NICHE_IDS).default("general"),
  isPublished: z.boolean().default(true),
  year: z.string().trim().min(4).max(10).default("2026"),
  creatorName: z.string().trim().min(1, "Nama kreator wajib diisi").max(100),
  creatorRole: z.string().trim().max(120).default("Content Creator & KOL"),
  location: z.string().trim().max(100).default("Indonesia"),
  avatarUrl: z
    .string()
    .trim()
    .max(500)
    .default("")
    .refine(isSafeAvatarUrl, "URL foto profil tidak valid."),
  about: z.string().trim().max(1000).default(""),
  audienceStrength: z.string().trim().max(500).default(""),
  instagramHandle: z.string().trim().max(60).default(""),
  instagramUrl: z
    .string()
    .trim()
    .max(250)
    .default("")
    .refine(isSafeSocialInput, "URL media sosial tidak valid."),
  tiktokHandle: z.string().trim().max(60).default(""),
  tiktokUrl: z
    .string()
    .trim()
    .max(250)
    .default("")
    .refine(isSafeSocialInput, "URL media sosial tidak valid."),
  tiktokProof: z.string().trim().max(140).default(""),
  threadsFollowers: z.string().trim().max(40).default(""),
  stableViewsRange: z.string().trim().max(80).default(""),
  whatsappNumber: z.string().trim().max(30).default(""),
  email: z.string().trim().max(120).default(""),
  metrics: z.array(rateCardMetricSchema).max(6).default([]),
  pastCollaborations: z.array(z.string().trim().min(1).max(80)).max(24).default([]),
  verifiedReels: z.array(verifiedReelSchema).max(12).default([]),
  singleServices: z.array(rateCardServiceSchema).max(20).default([]),
  bundles: z.array(rateCardServiceSchema).max(12).default([]),
  addons: z.array(rateCardAddonSchema).max(15).default([]),
  terms: z.array(z.string().trim().min(1).max(260)).max(12).default([]),
  showManagement: z.boolean().default(false),
  managementTitle: z.string().trim().max(120).default("Social Media Management & Retainer"),
  managementSubtitle: z.string().trim().max(260).default(""),
  managementFootnote: z.string().trim().max(240).default(""),
  managementPackages: z.array(rateCardManagementPackageSchema).max(6).default([]),
});

export type RateCardMetric = z.infer<typeof rateCardMetricSchema>;
export type VerifiedReel = z.infer<typeof verifiedReelSchema>;
export type RateCardService = z.infer<typeof rateCardServiceSchema>;
export type RateCardAddon = z.infer<typeof rateCardAddonSchema>;
export type RateCardManagementPackage = z.infer<typeof rateCardManagementPackageSchema>;
export type RateCardData = z.infer<typeof rateCardPayloadSchema>;
