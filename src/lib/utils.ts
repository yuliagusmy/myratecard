import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { RateCardAddon } from "@/types/rate-card";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rp${safe.toLocaleString("id-ID")}`;
}

export function formatAddonDisplayPrice(addon: RateCardAddon): string {
  if (addon.type === "fixed") {
    return `+${formatRupiah(addon.amount ?? 0)}`;
  }
  return `+${addon.percent ?? 0}%`;
}

export function calculateAddonAmount(
  addon: RateCardAddon,
  basePrice: number,
  isIncluded: boolean
): number {
  if (isIncluded) return 0;
  if (addon.type === "fixed") return Math.max(0, addon.amount ?? 0);
  return Math.round((basePrice * (addon.percent ?? 0)) / 100);
}

export function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function normalizeSocialUrl(url: string, platform: "instagram" | "tiktok", handle: string): string {
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const cleanHandle = handle.trim().replace(/^@+/, "");
  if (!cleanHandle) return "";
  if (platform === "instagram") {
    return `https://instagram.com/${cleanHandle}`;
  }
  return `https://www.tiktok.com/@${cleanHandle}`;
}

export function slugifyUsername(input: string): string {
  const cleaned = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "")
    .slice(0, 24);
  if (cleaned.length >= 3) return cleaned;
  return `kol-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getPublicRateCardUrl(username: string): string {
  const base =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "https://myratecard.web.id";
  return `${base}/${username}`;
}

export function getDisplayHost(): string {
  const base =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/^https?:\/\//, "").replace(/\/$/, "") ||
    "myratecard.web.id";
  return base;
}

export function getDonateUrl(): string {
  return process.env.NEXT_PUBLIC_DONATE_URL?.trim() || "";
}

export function createClientId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
