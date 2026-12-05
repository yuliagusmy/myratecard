"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, MapPin } from "lucide-react";
import { getThemeTokens, THEME_LIST } from "@/lib/themes";
import { cn, formatRupiah } from "@/lib/utils";
import type { ThemeId } from "@/types/rate-card";

const PREVIEW_SAMPLES: Record<
  ThemeId,
  {
    name: string;
    handle: string;
    role: string;
    location: string;
    followers: string;
    avgViews: string;
    pkgName: string;
    pkgPrice: number;
    singleName: string;
    singlePrice: number;
  }
> = {
  default: {
    name: "Nadia Putri",
    handle: "@nadiaputri.id",
    role: "Content Creator & Local Explorer",
    location: "Makassar, Indonesia",
    followers: "12.4K+",
    avgViews: "8.6K+",
    pkgName: "Paket Lengkap (Reels + 3 Story)",
    pkgPrice: 600000,
    singleName: "IG Reels + Mirroring TikTok",
    singlePrice: 350000,
  },
  neobrutalism: {
    name: "Raka Pratama",
    handle: "@rakajalan",
    role: "Urban Explorer & Creative Talent",
    location: "Bandung, Indonesia",
    followers: "9.8K+",
    avgViews: "14.2K+",
    pkgName: "Paket Campaign (2 Reels + 6 Story)",
    pkgPrice: 850000,
    singleName: "IG Reels Collab + TikTok",
    singlePrice: 325000,
  },
  swiss: {
    name: "Bagas Mahendra",
    handle: "@bagas.design",
    role: "Creative Director & Design Educator",
    location: "Jakarta Pusat",
    followers: "41.2K+",
    avgViews: "22.5K+",
    pkgName: "Brand Integration Pack",
    pkgPrice: 1500000,
    singleName: "Carousel Breakdown + Story",
    singlePrice: 650000,
  },
  noir: {
    name: "Aurelia Tan",
    handle: "@aureliatan",
    role: "Luxury Fashion & Editorial Talent",
    location: "Jakarta Selatan",
    followers: "64.8K+",
    avgViews: "38.0K+",
    pkgName: "Atelier Campaign Suite",
    pkgPrice: 2800000,
    singleName: "Editorial Reels + Styling",
    singlePrice: 1400000,
  },
  beauty: {
    name: "Clara Wijaya",
    handle: "@claraglow",
    role: "Beauty, Skincare & Fashion KOL",
    location: "Jakarta Selatan",
    followers: "28.5K+",
    avgViews: "19.4K+",
    pkgName: "Signature Launch Pack",
    pkgPrice: 950000,
    singleName: "GRWM / Honest Review Reels",
    singlePrice: 450000,
  },
  pop: {
    name: "Kezia Naomi",
    handle: "@kezianaomi",
    role: "Daily Vlog & K-Beauty Creator",
    location: "Tangerang Selatan",
    followers: "24.1K+",
    avgViews: "21.0K+",
    pkgName: "K-Glow Launch Bundle",
    pkgPrice: 780000,
    singleName: "TikTok & Reels Lip Swatch",
    singlePrice: 360000,
  },
  tech: {
    name: "Dimas Aditya",
    handle: "@dimas.setup",
    role: "Tech, Gadget & Desk Setup",
    location: "Yogyakarta",
    followers: "34.0K+",
    avgViews: "26.8K+",
    pkgName: "Product Launch Bundle",
    pkgPrice: 1200000,
    singleName: "Unboxing & Hands-On Short",
    singlePrice: 550000,
  },
  food: {
    name: "Salsa Kuliner",
    handle: "@salsamakan",
    role: "Foodie & Staycation Reviewer",
    location: "Surabaya",
    followers: "21.3K+",
    avgViews: "17.5K+",
    pkgName: "Paket Grand Opening Outlet",
    pkgPrice: 700000,
    singleName: "Food Review Visit Reels",
    singlePrice: 375000,
  },
  matcha: {
    name: "Hana Kirana",
    handle: "@hanajournal",
    role: "Cafe Hopper & Studygram",
    location: "Bandung",
    followers: "18.7K+",
    avgViews: "13.4K+",
    pkgName: "Weekend Cafe Story + Reels",
    pkgPrice: 680000,
    singleName: "Aesthetic Vlog + Story",
    singlePrice: 340000,
  },
  wellness: {
    name: "Alya Run Club",
    handle: "@alyamoves",
    role: "Running, Sport & Wellness",
    location: "Bali, Indonesia",
    followers: "16.1K+",
    avgViews: "11.2K+",
    pkgName: "Paket Rutinitas Sehat",
    pkgPrice: 650000,
    singleName: "Active Lifestyle Reels",
    singlePrice: 350000,
  },
};

export default function ThemeShowcaseCard() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>("default");
  const [selectedPlan, setSelectedPlan] = useState<"single" | "bundle">("bundle");
  const theme = getThemeTokens(selectedTheme);
  const sample = PREVIEW_SAMPLES[selectedTheme];
  const activeTotal = selectedPlan === "bundle" ? sample.pkgPrice : sample.singlePrice;

  return (
    <div className="space-y-4">
      {/* Theme selector pills */}
      <div
        role="tablist"
        aria-label="Pilih pratinjau tema KOL"
        className="flex items-center sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {THEME_LIST.map((item) => {
          const active = item.id === selectedTheme;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTheme(item.id)}
              className={cn(
                "shrink-0 min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]",
                active
                  ? "bg-[#141413] text-white border-[#141413]"
                  : "bg-white hover:bg-[#F2EFE9] text-[#141413] border-[#D4CFC4]"
              )}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                style={{ backgroundColor: item.swatches[2] }}
              />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Live themed card preview */}
      <div
        className={cn(
          "p-5 sm:p-6 border transition-all duration-200",
          theme.previewRadiusClass,
          theme.pageBg,
          theme.id === "neobrutalism"
            ? "border-2 border-black shadow-[5px_5px_0_0_#000]"
            : theme.id === "pop"
              ? "border-2 border-[#1B1D4E] shadow-[4px_4px_0_0_#1B1D4E]"
              : theme.id === "swiss"
                ? "border-2 border-[#111111]"
                : theme.isDark
                  ? "border-[#2C3A52]"
                  : "border-[#D4CFC4] shadow-sm"
        )}
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-current/15">
          <div>
            <span
              className={cn(
                "inline-block px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider mb-2",
                theme.badgeSoft
              )}
            >
              {theme.nicheLabel}
            </span>
            <h3 className={cn("text-2xl font-extrabold leading-tight", theme.headingFont)}>
              {sample.name}
            </h3>
            <p className={cn("text-xs sm:text-sm font-medium mt-0.5", theme.mutedText)}>
              {sample.role}
            </p>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold shrink-0",
              theme.cardMuted
            )}
          >
            <MapPin size={12} aria-hidden="true" />
            <span>{sample.location}</span>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-4">
          <div className={cn("p-3", theme.card)}>
            <p className="font-mono text-xl font-extrabold tabular-price">
              {sample.followers}
            </p>
            <p className={cn("text-xs font-medium", theme.mutedText)}>Followers</p>
          </div>
          <div className={cn("p-3", theme.metricHighlight)}>
            <p className="font-mono text-xl font-extrabold tabular-price">
              {sample.avgViews}
            </p>
            <p className="text-xs font-medium opacity-90">Median Views</p>
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            aria-pressed={selectedPlan === "single"}
            onClick={() => setSelectedPlan("single")}
            className={cn(
              "w-full p-3 flex items-center justify-between gap-2 text-left cursor-pointer transition-all",
              selectedPlan === "single" ? theme.cardSelected : cn(theme.card, theme.cardHover),
              theme.ringFocus
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className={cn(
                  "w-5 h-5 flex items-center justify-center shrink-0",
                  selectedPlan === "single" ? theme.checkboxChecked : theme.checkboxUnchecked
                )}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold truncate">{sample.singleName}</p>
                <p className={cn("text-[11px]", theme.mutedText)}>Layanan Satuan</p>
              </div>
            </div>
            <span
              className={cn(
                "shrink-0 px-2.5 py-1 font-mono text-xs font-bold tabular-price",
                theme.badgePrice
              )}
            >
              {formatRupiah(sample.singlePrice)}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={selectedPlan === "bundle"}
            onClick={() => setSelectedPlan("bundle")}
            className={cn(
              "w-full p-3.5 flex items-center justify-between gap-2 text-left cursor-pointer transition-all",
              selectedPlan === "bundle" ? theme.cardSelected : cn(theme.card, theme.cardHover),
              theme.ringFocus
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className={cn(
                  "w-5 h-5 flex items-center justify-center shrink-0",
                  selectedPlan === "bundle" ? theme.checkboxChecked : theme.checkboxUnchecked
                )}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold truncate">{sample.pkgName}</p>
                <p className={cn("text-[11px]", theme.mutedText)}>
                  {selectedPlan === "bundle"
                    ? "Terpilih di kalkulator estimasi"
                    : "Klik untuk hitung paket"}
                </p>
              </div>
            </div>
            <span className="font-mono text-sm font-extrabold tabular-price shrink-0">
              {formatRupiah(sample.pkgPrice)}
            </span>
          </button>
        </div>

        <div className="mt-4 pt-3.5 border-t border-current/15 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className={cn("block font-mono text-[10px] uppercase tracking-wider", theme.mutedText)}>
              Estimasi aktif
            </span>
            <span className="font-mono text-sm font-extrabold tabular-price">
              {formatRupiah(activeTotal)}
            </span>
          </div>
          <Link
            href={`/demo?theme=${selectedTheme}`}
            className={cn(
              "px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 shrink-0",
              theme.primaryButton,
              theme.ringFocus
            )}
          >
            <span>Lihat Demo Penuh</span>
            <ExternalLink size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}
