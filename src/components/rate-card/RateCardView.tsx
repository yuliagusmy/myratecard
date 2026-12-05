"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  ArrowDown,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Palette,
  RotateCcw,
  Share2,
  ShoppingBag,
  X,
} from "lucide-react";
import type { RateCardData, ThemeId } from "@/types/rate-card";
import { THEME_LIST, getThemeTokens } from "@/lib/themes";
import {
  calculateAddonAmount,
  cn,
  formatAddonDisplayPrice,
  formatRupiah,
  getInitials,
  isSafeAvatarSrc,
  normalizeSocialUrl,
  safeExternalUrl,
  sanitizeWhatsappNumber,
} from "@/lib/utils";
import { BrandMark, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";

interface RateCardViewProps {
  data: RateCardData;
  isDemo?: boolean;
  initialThemeOverride?: ThemeId;
}

export default function RateCardView({
  data,
  isDemo = false,
  initialThemeOverride,
}: RateCardViewProps) {
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>(
    initialThemeOverride ?? data.theme ?? "default"
  );
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedPageUrl, setCopiedPageUrl] = useState(false);
  const [summaryInView, setSummaryInView] = useState(false);
  const proofRailRef = useRef<HTMLDivElement>(null);

  const theme = getThemeTokens(activeThemeId);

  const allServices = useMemo(
    () => [...data.singleServices, ...data.bundles],
    [data.singleServices, data.bundles]
  );

  const selectedItem = useMemo(
    () => allServices.find((item) => item.id === selectedItemId) ?? null,
    [allServices, selectedItemId]
  );

  const basePrice = selectedItem?.price ?? 0;

  const isAddonIncludedInSelected = (addonId: string) =>
    Boolean(selectedItem?.includedAddonIds?.includes(addonId));

  const activeAddons = useMemo(
    () =>
      data.addons.filter((addon) => {
        if (!selectedAddonIds.includes(addon.id)) return false;
        if (selectedItem?.includedAddonIds?.includes(addon.id)) return false;
        return true;
      }),
    [data.addons, selectedAddonIds, selectedItem]
  );

  const addonsTotal = useMemo(
    () =>
      activeAddons.reduce(
        (sum, addon) => sum + calculateAddonAmount(addon, basePrice, false),
        0
      ),
    [activeAddons, basePrice]
  );

  const grandTotal = basePrice + addonsTotal;
  const whatsappClean = sanitizeWhatsappNumber(data.whatsappNumber);
  const igUrl = normalizeSocialUrl(data.instagramUrl, "instagram", data.instagramHandle);
  const tiktokUrl = normalizeSocialUrl(data.tiktokUrl, "tiktok", data.tiktokHandle);
  const printHref = `/${data.username}/print${
    isDemo && activeThemeId !== data.theme ? `?theme=${activeThemeId}` : ""
  }`;

  useEffect(() => {
    if (isDemo || !data.username || data.username === "demo") return;
    const payload = JSON.stringify({ username: data.username, event: "view" });
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, [data.username, isDemo]);

  const trackEvent = (event: "view" | "wa_click") => {
    if (isDemo || !data.username || data.username === "demo") return;
    const payload = JSON.stringify({ username: data.username, event });
    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        if (navigator.sendBeacon("/api/track", blob)) return;
      }
    } catch {
      // Fallback ke fetch di bawah
    }
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  };

  useEffect(() => {
    const target =
      document.getElementById("estimator-summary") ??
      document.getElementById("estimator");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setSummaryInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const handleSelectItem = (id: string) => {
    if (selectedItemId === id) {
      setSelectedItemId(null);
      setSelectedAddonIds([]);
      return;
    }
    const nextItem = allServices.find((item) => item.id === id);
    setSelectedItemId(id);
    if (nextItem?.includedAddonIds?.length) {
      setSelectedAddonIds((prev) =>
        prev.filter((addonId) => !nextItem.includedAddonIds?.includes(addonId))
      );
    }
  };

  const handleToggleAddon = (addonId: string) => {
    if (isAddonIncludedInSelected(addonId)) return;
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleReset = () => {
    setSelectedItemId(null);
    setSelectedAddonIds([]);
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollProofRail = (direction: "left" | "right") => {
    proofRailRef.current?.scrollBy({
      left: direction === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };

  const buildSummaryText = () => {
    const greetingTarget = data.instagramHandle
      ? `${data.creatorName} (${data.instagramHandle})`
      : data.creatorName;

    if (!selectedItem) {
      return `Halo ${greetingTarget}, saya ingin berdiskusi untuk kolaborasi konten / brief custom.`;
    }

    const addonLines =
      activeAddons.length > 0
        ? activeAddons
            .map(
              (a) =>
                `- ${a.name} (${formatRupiah(calculateAddonAmount(a, basePrice, false))})`
            )
            .join("\n")
        : "- Tanpa add-on tambahan";

    return [
      `Halo ${greetingTarget}, saya ingin memesan kolaborasi Rate Card ${data.year}:`,
      "",
      `Pilihan: ${selectedItem.name} (${formatRupiah(selectedItem.price)})`,
      selectedItem.detail ? `Detail: ${selectedItem.detail}` : null,
      "Add-Ons:",
      addonLines,
      "",
      `Total Estimasi: ${formatRupiah(grandTotal)}`,
      "",
      "Mohon info ketersediaan jadwal produksi.",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
  };

  const handleWhatsAppBooking = () => {
    if (!whatsappClean) return;
    trackEvent("wa_click");
    try {
      confetti({
        particleCount: 55,
        spread: 55,
        origin: { y: 0.72 },
      });
    } catch {
      // Abaikan jika canvas tidak tersedia
    }
    const url = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
      buildSummaryText()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleCopyPageUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedPageUrl(true);
      setTimeout(() => setCopiedPageUrl(false), 2200);
    } catch {
      setCopiedPageUrl(false);
    }
  };

  const handleDiscussManagement = (packageName: string, priceRange: string) => {
    if (!whatsappClean) return;
    trackEvent("wa_click");
    const greetingTarget = data.instagramHandle
      ? `${data.creatorName} (${data.instagramHandle})`
      : data.creatorName;
    const message = [
      `Halo ${greetingTarget}, saya tertarik mendiskusikan paket ${packageName} (${priceRange}).`,
      "",
      "Boleh info ketersediaan waktu untuk membahas kebutuhan brand kami?",
    ].join("\n");
    window.open(
      `https://wa.me/${whatsappClean}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const bundleGridCols =
    data.bundles.length === 1
      ? "grid-cols-1 max-w-xl"
      : data.bundles.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  const managementGridCols =
    data.managementPackages.length === 1
      ? "grid-cols-1 max-w-xl"
      : data.managementPackages.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  return (
    <div className={cn("min-h-screen transition-colors duration-200", theme.pageBg)}>
      {/* Demo-only Theme Switcher Bar */}
      {isDemo ? (
        <div
          className={cn(
            "sticky top-0 z-40 border-b backdrop-blur-md",
            theme.isDark
              ? "bg-[#0B0F17]/90 border-[#263248]"
              : "bg-white/95 border-neutral-200"
          )}
        >
          <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold min-w-0 flex-1">
              <Palette size={15} className="shrink-0" />
              <span className="hidden sm:inline shrink-0">Tema:</span>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {THEME_LIST.map((item) => {
                  const active = item.id === activeThemeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveThemeId(item.id)}
                      className={cn(
                        "shrink-0 min-h-[34px] px-2.5 py-1 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
                        item.previewRadiusClass === "rounded-none" ? "rounded-none" : "rounded-lg",
                        theme.ringFocus,
                        active
                          ? theme.primaryButton
                          : theme.isDark
                            ? "bg-[#151D2C] text-[#CBD5E1] hover:text-white border border-[#2C3A52]"
                            : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200 border border-neutral-300"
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
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/login"
                className={cn(
                  "min-h-[34px] px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 transition-all",
                  theme.primaryButton,
                  theme.ringFocus
                )}
              >
                <span className="hidden sm:inline">Buat Rate Card Sendiri</span>
                <span className="sm:hidden">Buat Gratis</span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <main className="pb-24 md:pb-16">
        {/* HERO & MEDIA KIT */}
        <section id="media-kit" className={cn("py-10 sm:py-14 scroll-mt-16", theme.heroSection)}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
            {theme.heroLayout === "architectural" ? (
              <div className={cn("pb-3 border-b flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-wider", theme.sectionDivider)}>
                <span>RATE CARD // {data.year}</span>
                <span>@{data.username}</span>
                <span>{data.location || "Indonesia"}</span>
              </div>
            ) : theme.heroLayout === "editorial-split" ? (
              <div className={cn("pb-3 border-b flex flex-wrap items-center justify-between gap-2 text-xs font-medium", theme.sectionDivider, theme.mutedText)}>
                <span className={cn("font-mono uppercase tracking-widest text-[11px] font-bold", theme.eyebrowText)}>
                  Editorial Media Kit {data.year}
                </span>
                <span className="font-mono text-[11px]">
                  {data.instagramHandle || `@${data.username}`}
                </span>
              </div>
            ) : null}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
              {/* Creator Photo Card */}
              <div
                className={cn(
                  theme.heroLayout === "editorial-split"
                    ? "lg:col-span-4 lg:order-2"
                    : "lg:col-span-4"
                )}
              >
                <div className={cn("max-w-[300px] sm:max-w-[320px] mx-auto p-3.5 sm:p-4", theme.photoFrame)}>
                  <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-current/15">
                    <span className={cn("font-mono text-[11px] font-bold px-2 py-0.5 uppercase", theme.badgeSoft)}>
                      Media Kit {data.year}
                    </span>
                    {data.instagramHandle ? (
                      <span className={cn("font-mono text-[11px] font-semibold truncate", theme.bodyText)}>
                        {data.instagramHandle}
                      </span>
                    ) : null}
                  </div>

                  <div className={cn("relative aspect-[4/5] w-full overflow-hidden flex items-center justify-center", theme.photoBackdrop)}>
                    {data.avatarUrl && isSafeAvatarSrc(data.avatarUrl) ? (
                      <img
                        src={data.avatarUrl}
                        alt={data.creatorName}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className={cn("text-5xl font-bold select-none", theme.headingFont, theme.bodyText)}>
                        {getInitials(data.creatorName)}
                      </span>
                    )}
                  </div>

                  {data.location ? (
                    <div className={cn("mt-3 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold", theme.cardMuted)}>
                      <MapPin size={14} className="shrink-0" />
                      <span className="truncate">{data.location}</span>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Creator Summary & Direct Actions */}
              <div
                className={cn(
                  "min-w-0 space-y-5",
                  theme.heroLayout === "editorial-split"
                    ? "lg:col-span-8 lg:order-1"
                    : "lg:col-span-8"
                )}
              >
                <div className="inline-flex items-center gap-2">
                  <span className={cn("px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide", theme.badgeSoft)}>
                    Official Rate Card {data.year}
                  </span>
                </div>

                <div>
                  <h1
                    className={cn(
                      "text-[clamp(2rem,6vw,3.4rem)] font-extrabold leading-[1.08]",
                      theme.headingFont,
                      theme.bodyText
                    )}
                  >
                    {data.creatorName}
                  </h1>
                  {data.creatorRole ? (
                    <p className={cn("mt-2 text-base sm:text-lg font-semibold", theme.mutedText)}>
                      {data.creatorRole}
                    </p>
                  ) : null}
                </div>

                {data.about ? (
                  <p className={cn("text-sm sm:text-base leading-relaxed max-w-2xl", theme.mutedText)}>
                    {data.about}
                  </p>
                ) : null}

                {data.audienceStrength ? (
                  <div className={cn("p-4 max-w-2xl", theme.cardMuted)}>
                    <p className={cn("font-mono text-[11px] font-bold uppercase tracking-wider mb-1", theme.eyebrowText)}>
                      Kekuatan Audiens
                    </p>
                    <p className={cn("text-xs sm:text-sm font-medium leading-relaxed", theme.bodyText)}>
                      {data.audienceStrength}
                    </p>
                  </div>
                ) : null}

                {/* Primary Actions */}
                <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToElement("estimator")}
                    className={cn(
                      "min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                      theme.primaryButton,
                      theme.ringFocus
                    )}
                  >
                    <Calculator size={16} className="shrink-0" />
                    <span>Hitung &amp; Pesan Paket</span>
                  </button>

                  <Link
                    href={printHref}
                    className={cn(
                      "min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-all",
                      theme.secondaryButton,
                      theme.ringFocus
                    )}
                  >
                    <FileText size={16} className="shrink-0" />
                    <span>Lihat / Cetak PDF</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleCopyPageUrl}
                    className={cn(
                      "min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                      theme.secondaryButton,
                      theme.ringFocus
                    )}
                  >
                    {copiedPageUrl ? (
                      <Check size={16} className="shrink-0" />
                    ) : (
                      <Share2 size={16} className="shrink-0" />
                    )}
                    <span>{copiedPageUrl ? "Link Disalin" : "Salin Link"}</span>
                  </button>

                  {igUrl ? (
                    <a
                      href={igUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-all",
                        theme.socialPrimaryButton,
                        theme.ringFocus
                      )}
                    >
                      <InstagramIcon size={16} className="shrink-0" />
                      <span>{data.instagramHandle || "Instagram"}</span>
                    </a>
                  ) : null}

                  {tiktokUrl ? (
                    <a
                      href={tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold transition-all",
                        theme.socialSecondaryButton,
                        theme.ringFocus
                      )}
                    >
                      <TikTokIcon size={16} className="shrink-0" />
                      <span>{data.tiktokHandle || "TikTok"}</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Metrics */}
            {data.metrics.length > 0 ? (
              <div className="space-y-3.5">
                <h2 className={cn("font-mono text-xs sm:text-sm font-bold uppercase tracking-wider", theme.eyebrowText)}>
                  Audiens &amp; Insight Media Sosial
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {data.metrics.map((metric, idx) => {
                    const isLastHighlight = idx === data.metrics.length - 1 && data.metrics.length >= 3;
                    return (
                      <div
                        key={metric.id}
                        className={cn(
                          "p-4 sm:p-5 min-w-0",
                          isLastHighlight ? theme.metricHighlight : theme.card
                        )}
                      >
                        <p className="font-mono text-2xl sm:text-3xl font-extrabold tracking-tight leading-none tabular-price">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm font-semibold leading-snug">
                          {metric.label}
                        </p>
                        {metric.note ? (
                          <p className="mt-1 font-mono text-[11px] opacity-85">
                            ({metric.note})
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {data.stableViewsRange || data.threadsFollowers || data.tiktokProof ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {data.stableViewsRange ? (
                      <span className={cn("px-3 py-1.5 font-mono text-xs font-semibold", theme.cardMuted)}>
                        Views Stabil: {data.stableViewsRange}
                      </span>
                    ) : null}
                    {data.threadsFollowers ? (
                      <span className={cn("px-3 py-1.5 font-mono text-xs font-semibold", theme.cardMuted)}>
                        Threads: {data.threadsFollowers}
                      </span>
                    ) : null}
                    {data.tiktokProof ? (
                      <span className={cn("px-3 py-1.5 font-mono text-xs font-semibold inline-flex items-center gap-1.5", theme.badgeSoft)}>
                        <TikTokIcon size={13} className="shrink-0" />
                        <span>TikTok: {data.tiktokProof}</span>
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Past Collaborations & Verified Content Proof */}
            {data.pastCollaborations.length > 0 || data.verifiedReels.length > 0 ? (
              <div className={cn("p-4 sm:p-6 space-y-5 min-w-0", theme.card)}>
                {data.pastCollaborations.length > 0 ? (
                  <div>
                    <p className={cn("font-mono text-xs font-bold uppercase tracking-wider mb-3", theme.eyebrowText)}>
                      Kolaborasi Terdahulu
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {data.pastCollaborations.map((brand) => (
                        <span
                          key={brand}
                          className={cn("px-3 py-1.5 text-xs sm:text-sm font-semibold", theme.cardMuted)}
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {data.verifiedReels.length > 0 ? (
                  <div className={cn(data.pastCollaborations.length > 0 && "pt-4 border-t border-current/15")}>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className={cn("font-mono text-xs font-bold uppercase tracking-wider", theme.eyebrowText)}>
                        Bukti Konten &amp; Kolaborasi
                      </p>

                      <div className="hidden sm:flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => scrollProofRail("left")}
                          aria-label="Geser bukti konten ke kiri"
                          className={cn(
                            "w-9 h-9 flex items-center justify-center transition-all cursor-pointer",
                            theme.secondaryButton,
                            theme.ringFocus
                          )}
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollProofRail("right")}
                          aria-label="Geser bukti konten ke kanan"
                          className={cn(
                            "w-9 h-9 flex items-center justify-center transition-all cursor-pointer",
                            theme.secondaryButton,
                            theme.ringFocus
                          )}
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>

                    <div
                      ref={proofRailRef}
                      className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                      {data.verifiedReels.map((reel) => {
                        const safeUrl = safeExternalUrl(reel.url);
                        if (!safeUrl) return null;
                        const isTikTok = safeUrl.includes("tiktok.com");
                        return (
                          <a
                            key={reel.id}
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              "shrink-0 w-[245px] sm:w-[265px] snap-start p-4 flex flex-col justify-between gap-3 transition-all",
                              theme.cardMuted,
                              theme.cardHover,
                              theme.ringFocus
                            )}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2.5">
                                <span className={cn("px-2 py-0.5 font-mono text-[10px] font-bold uppercase", theme.badgeSoft)}>
                                  {reel.category || "Konten"}
                                </span>
                                <span className="opacity-80">
                                  {isTikTok ? <TikTokIcon size={14} /> : <InstagramIcon size={14} />}
                                </span>
                              </div>
                              <p className={cn("inline-block px-2 py-0.5 font-mono text-xs font-bold mb-2", theme.badgeSolid)}>
                                {reel.metric}
                              </p>
                              <h3 className={cn("text-sm font-bold leading-snug line-clamp-2", theme.bodyText)}>
                                {reel.title}
                              </h3>
                              <p className={cn("font-mono text-[11px] font-medium mt-1 truncate", theme.mutedText)}>
                                {reel.brand}
                              </p>
                            </div>
                            <div className="pt-2.5 border-t border-current/15 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                              <span>{isTikTok ? "Buka TikTok" : "Buka Instagram"}</span>
                              <ExternalLink size={13} />
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Quick Section Jump Bar */}
            <nav
              aria-label="Navigasi cepat bagian rate card"
              className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {data.singleServices.length > 0 ? (
                <button
                  type="button"
                  onClick={() => scrollToElement("layanan-satuan")}
                  className={cn(
                    "shrink-0 min-h-[38px] px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-all",
                    theme.secondaryButton,
                    theme.ringFocus
                  )}
                >
                  01 Satuan
                </button>
              ) : null}
              {data.bundles.length > 0 ? (
                <button
                  type="button"
                  onClick={() => scrollToElement("paket-bundling")}
                  className={cn(
                    "shrink-0 min-h-[38px] px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-all",
                    theme.secondaryButton,
                    theme.ringFocus
                  )}
                >
                  02 Paket Bundling
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => scrollToElement("estimator")}
                className={cn(
                  "shrink-0 min-h-[38px] px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-all",
                  theme.secondaryButton,
                  theme.ringFocus
                )}
              >
                03 Add-Ons &amp; Hitung
              </button>
              {data.showManagement && data.managementPackages.length > 0 ? (
                <button
                  type="button"
                  onClick={() => scrollToElement("retainer")}
                  className={cn(
                    "shrink-0 min-h-[38px] px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-all",
                    theme.secondaryButton,
                    theme.ringFocus
                  )}
                >
                  04 Jasa Retainer
                </button>
              ) : null}
            </nav>
          </div>
        </section>

        {/* 01 / LAYANAN SATUAN */}
        {data.singleServices.length > 0 ? (
          <section id="layanan-satuan" className={cn("py-10 sm:py-14 scroll-mt-16", theme.sectionAlt, theme.sectionDivider)}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
                <div>
                  <p className={cn("font-mono text-xs font-bold uppercase tracking-wider mb-1", theme.eyebrowText)}>
                    01 / Layanan Satuan
                  </p>
                  <h2 className={cn("text-[clamp(1.4rem,4.5vw,2.15rem)] font-extrabold", theme.headingFont, theme.bodyText)}>
                    Tarif Layanan Satuan
                  </h2>
                </div>
                <p className={cn("text-xs sm:text-sm max-w-md", theme.mutedText)}>
                  Klik salah satu layanan untuk menghitung total estimasi di kalkulator bawah.
                </p>
              </div>

              <div className="space-y-3">
                {data.singleServices.map((service) => {
                  const isSelected = selectedItemId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectItem(service.id)}
                      className={cn(
                        "w-full min-h-[60px] p-4 sm:px-5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer",
                        isSelected ? theme.cardSelected : cn(theme.card, theme.cardHover),
                        theme.ringFocus
                      )}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "w-6 h-6 flex items-center justify-center shrink-0 transition-colors",
                            isSelected ? theme.checkboxChecked : theme.checkboxUnchecked
                          )}
                        >
                          <Check size={14} className="stroke-[3]" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={cn("text-sm sm:text-base font-bold", theme.bodyText)}>
                              {service.name}
                            </span>
                            {isSelected ? (
                              <span className={cn("px-2 py-0.5 font-mono text-[10px] font-bold uppercase", theme.badgeSelected)}>
                                Dipilih
                              </span>
                            ) : null}
                          </div>
                          {service.detail ? (
                            <p className={cn("text-xs sm:text-sm mt-0.5", theme.mutedText)}>
                              {service.detail}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <span className={cn("shrink-0 px-3 py-1.5 font-mono text-xs sm:text-sm font-bold tabular-price", theme.badgePrice)}>
                        {formatRupiah(service.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        ) : null}

        {/* 02 / PAKET BUNDLING */}
        {data.bundles.length > 0 ? (
          <section id="paket-bundling" className={cn("py-10 sm:py-14 scroll-mt-16", theme.sectionMain, theme.sectionDivider)}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
                <div>
                  <p className={cn("font-mono text-xs font-bold uppercase tracking-wider mb-1", theme.eyebrowText)}>
                    02 / Paket Bundling
                  </p>
                  <h2 className={cn("text-[clamp(1.4rem,4.5vw,2.15rem)] font-extrabold", theme.headingFont, theme.bodyText)}>
                    Pilih Paket Kolaborasi
                  </h2>
                </div>
                {selectedItemId ? (
                  <button
                    type="button"
                    onClick={() => scrollToElement("estimator")}
                    className={cn(
                      "min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold w-fit cursor-pointer transition-all",
                      theme.secondaryButton,
                      theme.ringFocus
                    )}
                  >
                    <span>Lihat Estimasi</span>
                    <ArrowDown size={15} />
                  </button>
                ) : null}
              </div>

              <div className={cn("grid gap-4 sm:gap-6", bundleGridCols)}>
                {data.bundles.map((bundle) => {
                  const isSelected = selectedItemId === bundle.id;
                  const isFeatured = Boolean(bundle.badge);
                  const savings =
                    bundle.normalPrice && bundle.normalPrice > bundle.price
                      ? bundle.normalPrice - bundle.price
                      : 0;

                  return (
                    <div
                      key={bundle.id}
                      className={cn(
                        "h-full p-5 sm:p-6 flex flex-col justify-between transition-colors",
                        isSelected
                          ? theme.cardSelected
                          : isFeatured
                            ? theme.cardHighlight
                            : theme.card
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h3 className={cn("text-lg sm:text-xl font-extrabold", theme.headingFont, theme.bodyText)}>
                            {bundle.name}
                          </h3>
                          {bundle.badge ? (
                            <span className={cn("shrink-0 px-2 py-0.5 font-mono text-[10px] font-bold uppercase", theme.badgeSolid)}>
                              {bundle.badge}
                            </span>
                          ) : null}
                        </div>

                        <div className="mb-4">
                          <p className={cn("font-mono text-2xl sm:text-3xl font-extrabold leading-none tabular-price", theme.bodyText)}>
                            {formatRupiah(bundle.price)}
                          </p>
                          {savings > 0 && bundle.normalPrice ? (
                            <div className="flex flex-wrap items-center gap-2 mt-2">
                              <span className={cn("font-mono text-xs line-through", theme.mutedText)}>
                                Normal {formatRupiah(bundle.normalPrice)}
                              </span>
                              <span className={cn("px-2 py-0.5 font-mono text-[10px] font-bold", theme.badgeSoft)}>
                                Hemat {formatRupiah(savings)}
                              </span>
                            </div>
                          ) : null}
                        </div>

                        {bundle.features && bundle.features.length > 0 ? (
                          <ul className="space-y-2 mb-6">
                            {bundle.features.map((feature, idx) => (
                              <li
                                key={`${bundle.id}-f-${idx}`}
                                className={cn("flex items-start gap-2 text-xs sm:text-sm font-medium", theme.bodyText)}
                              >
                                <Check size={16} className="shrink-0 mt-0.5 stroke-[2.5]" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        ) : bundle.detail ? (
                          <p className={cn("text-xs sm:text-sm mb-6", theme.mutedText)}>
                            {bundle.detail}
                          </p>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectItem(bundle.id)}
                        className={cn(
                          "w-full min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                          isSelected ? theme.primaryButton : theme.secondaryButton,
                          theme.ringFocus
                        )}
                      >
                        {isSelected ? "Paket Dipilih" : "Pilih Paket Ini"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ) : null}

        {/* 03 / ADD-ONS, KETENTUAN & ESTIMATOR */}
        <section id="estimator" className={cn("py-10 sm:py-14 scroll-mt-16", theme.sectionAlt, theme.sectionDivider)}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
              {/* Left: Add-ons & Terms */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className={cn("font-mono text-xs font-bold uppercase tracking-wider mb-1", theme.eyebrowText)}>
                    03 / Add-Ons &amp; Ketentuan
                  </p>
                  <h2 className={cn("text-[clamp(1.4rem,4.5vw,2.15rem)] font-extrabold", theme.headingFont, theme.bodyText)}>
                    Tambahan Kebutuhan Campaign
                  </h2>
                </div>

                {data.addons.length > 0 ? (
                  <div className="space-y-3">
                    {data.addons.map((addon) => {
                      const included = isAddonIncludedInSelected(addon.id);
                      const checked = included || selectedAddonIds.includes(addon.id);
                      const calculated = calculateAddonAmount(addon, basePrice, included);

                      return (
                        <button
                          key={addon.id}
                          type="button"
                          disabled={included}
                          aria-pressed={checked}
                          onClick={() => handleToggleAddon(addon.id)}
                          className={cn(
                            "w-full min-h-[60px] p-4 text-left flex items-start justify-between gap-3 transition-all",
                              included
                                ? cn(theme.cardMuted, "opacity-80 cursor-not-allowed")
                                : checked
                                  ? cn(theme.cardSelected, "cursor-pointer")
                                  : cn(theme.card, theme.cardHover, "cursor-pointer"),
                            theme.ringFocus
                          )}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "mt-0.5 w-6 h-6 flex items-center justify-center shrink-0",
                                checked ? theme.checkboxChecked : theme.checkboxUnchecked
                              )}
                            >
                              <Check size={14} className="stroke-[3]" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={cn("text-sm sm:text-base font-bold", theme.bodyText)}>
                                  {addon.name}
                                </span>
                                {included ? (
                                  <span className={cn("px-2 py-0.5 font-mono text-[10px] font-bold", theme.badgeSoft)}>
                                    Termasuk di Paket (Rp0)
                                  </span>
                                ) : null}
                              </div>
                              {addon.note ? (
                                <p className={cn("text-xs sm:text-sm mt-0.5 leading-snug", theme.mutedText)}>
                                  {addon.note}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div className="shrink-0 text-right">
                            <span className={cn("inline-block px-2.5 py-1 font-mono text-xs sm:text-sm font-bold", theme.badgeSoft)}>
                              {formatAddonDisplayPrice(addon)}
                            </span>
                            {selectedItem && !included && addon.type === "percent" ? (
                              <p className={cn("font-mono text-[11px] font-semibold mt-1", theme.mutedText)}>
                                +{formatRupiah(calculated)}
                              </p>
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {data.terms.length > 0 ? (
                  <div className={cn("p-5", theme.card)}>
                    <h3 className={cn("font-mono text-xs sm:text-sm font-bold uppercase tracking-wider mb-3", theme.eyebrowText)}>
                      Ketentuan Kerja Sama
                    </h3>
                    <ol className={cn("space-y-2 list-decimal list-inside text-xs sm:text-sm leading-relaxed", theme.mutedText)}>
                      {data.terms.map((term, idx) => (
                        <li key={`term-${idx}`}>{term}</li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>

              {/* Right: Sticky Summary & Booking Card */}
              <div id="estimator-summary" className="lg:col-span-5 lg:sticky lg:top-20 scroll-mt-20">
                <div className={cn("p-5 sm:p-6 space-y-4", theme.cardMuted)}>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-current/15">
                    <div>
                      <p className={cn("font-mono text-[11px] font-bold uppercase", theme.eyebrowText)}>
                        Ringkasan Estimasi
                      </p>
                      <h3 className={cn("text-lg sm:text-xl font-extrabold", theme.headingFont, theme.bodyText)}>
                        Booking Kolaborasi
                      </h3>
                    </div>
                    {selectedItem || selectedAddonIds.length > 0 ? (
                      <button
                        type="button"
                        onClick={handleReset}
                        className={cn(
                          "min-h-[38px] px-3 py-1 font-mono text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
                          theme.secondaryButton,
                          theme.ringFocus
                        )}
                      >
                        <RotateCcw size={12} />
                        <span>Reset</span>
                      </button>
                    ) : null}
                  </div>

                  {selectedItem ? (
                    <div className="space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className={cn("font-bold", theme.bodyText)}>{selectedItem.name}</p>
                          {selectedItem.detail ? (
                            <p className={cn("text-xs", theme.mutedText)}>{selectedItem.detail}</p>
                          ) : null}
                        </div>
                        <span className={cn("font-mono font-bold shrink-0", theme.bodyText)}>
                          {formatRupiah(selectedItem.price)}
                        </span>
                      </div>

                      {activeAddons.map((addon) => (
                        <div key={addon.id} className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                          <span className={theme.mutedText}>
                            + {addon.name} ({formatAddonDisplayPrice(addon)})
                          </span>
                          <span className={cn("font-mono font-bold shrink-0", theme.bodyText)}>
                            {formatRupiah(calculateAddonAmount(addon, basePrice, false))}
                          </span>
                        </div>
                      ))}

                      <div className="pt-3 border-t border-dashed border-current/25 flex items-baseline justify-between gap-2">
                        <span className={cn("font-mono text-xs font-bold uppercase", theme.eyebrowText)}>
                          Total Estimasi
                        </span>
                        <span className={cn("font-mono text-2xl sm:text-3xl font-extrabold tabular-price", theme.bodyText)}>
                          {formatRupiah(grandTotal)}
                        </span>
                      </div>
                      <p className={cn("text-xs leading-snug", theme.mutedText)}>
                        Estimasi bersifat indikatif. Detail brief dan jadwal produksi dikonfirmasi saat diskusi.
                      </p>
                    </div>
                  ) : (
                    <div className={cn("p-4 text-xs sm:text-sm leading-relaxed", theme.card)}>
                      Belum ada layanan dipilih. Klik layanan satuan atau paket bundling di atas untuk menghitung estimasi biaya, atau ajukan brief custom langsung.
                    </div>
                  )}

                  <div className="space-y-2.5 pt-1">
                    {whatsappClean ? (
                      <button
                        type="button"
                        onClick={handleWhatsAppBooking}
                        className={cn(
                          "w-full min-h-[48px] px-4 py-3 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer",
                          theme.whatsappButton,
                          theme.ringFocus
                        )}
                      >
                        <WhatsAppIcon size={18} className="shrink-0" />
                        <span>
                          {selectedItem ? "Pesan via WhatsApp" : "Konsultasi Brief via WhatsApp"}
                        </span>
                      </button>
                    ) : data.email ? (
                      <a
                        href={`mailto:${data.email}?subject=${encodeURIComponent(
                          `Kolaborasi Rate Card ${data.year}`
                        )}&body=${encodeURIComponent(buildSummaryText())}`}
                        className={cn(
                          "w-full min-h-[48px] px-4 py-3 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all",
                          theme.primaryButton,
                          theme.ringFocus
                        )}
                      >
                        <Mail size={17} className="shrink-0" />
                        <span>Kirim Brief via Email</span>
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className={cn(
                        "w-full min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer",
                        theme.secondaryButton,
                        theme.ringFocus
                      )}
                    >
                      {copiedSummary ? <Check size={16} /> : <Copy size={16} />}
                      <span>
                        {copiedSummary ? "Ringkasan Disalin" : "Salin Ringkasan untuk DM"}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-2.5">
                      {igUrl ? (
                        <a
                          href={igUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "min-h-[44px] px-3 py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all",
                            theme.socialSecondaryButton,
                            theme.ringFocus
                          )}
                        >
                          <InstagramIcon size={15} className="shrink-0" />
                          <span>DM Instagram</span>
                        </a>
                      ) : data.email ? (
                        <a
                          href={`mailto:${data.email}`}
                          className={cn(
                            "min-h-[44px] px-3 py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all",
                            theme.socialSecondaryButton,
                            theme.ringFocus
                          )}
                        >
                          <Mail size={15} className="shrink-0" />
                          <span>Email</span>
                        </a>
                      ) : (
                        <div />
                      )}

                      <Link
                        href={printHref}
                        className={cn(
                          "min-h-[44px] px-3 py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all",
                          theme.secondaryButton,
                          theme.ringFocus
                        )}
                      >
                        <FileText size={15} className="shrink-0" />
                        <span>Cetak PDF</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / OPTIONAL MANAGEMENT / RETAINER PACKAGES */}
        {data.showManagement && data.managementPackages.length > 0 ? (
          <section id="retainer" className={cn("py-10 sm:py-14 scroll-mt-16", theme.sectionMain, theme.sectionDivider)}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
                <div>
                  <p className={cn("font-mono text-xs font-bold uppercase tracking-wider mb-1", theme.eyebrowText)}>
                    04 / Jasa Tambahan &amp; Retainer
                  </p>
                  <h2 className={cn("text-[clamp(1.4rem,4.5vw,2.15rem)] font-extrabold", theme.headingFont, theme.bodyText)}>
                    {data.managementTitle || "Social Media Management & Retainer"}
                  </h2>
                </div>
                {data.managementSubtitle ? (
                  <p className={cn("text-xs sm:text-sm max-w-md", theme.mutedText)}>
                    {data.managementSubtitle}
                  </p>
                ) : null}
              </div>

              <div className={cn("grid gap-4 sm:gap-6", managementGridCols)}>
                {data.managementPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={cn(
                      "h-full p-5 sm:p-6 flex flex-col justify-between min-w-0",
                      pkg.badge ? theme.cardHighlight : theme.card
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <h3 className={cn("text-lg sm:text-xl font-extrabold", theme.headingFont, theme.bodyText)}>
                          {pkg.name}
                        </h3>
                        {pkg.badge ? (
                          <span className={cn("shrink-0 px-2 py-0.5 font-mono text-[10px] font-bold uppercase", theme.badgeSolid)}>
                            {pkg.badge}
                          </span>
                        ) : null}
                      </div>

                      <p className={cn("font-mono text-xs sm:text-sm font-bold px-3 py-1.5 inline-block mb-3", theme.badgeSoft)}>
                        {pkg.priceRange}
                      </p>

                      {pkg.summary ? (
                        <p className={cn("text-xs sm:text-sm leading-relaxed mb-4", theme.mutedText)}>
                          {pkg.summary}
                        </p>
                      ) : null}

                      {pkg.deliverables.length > 0 ? (
                        <ul className="space-y-2 mb-6">
                          {pkg.deliverables.map((item, idx) => (
                            <li
                              key={`${pkg.id}-d-${idx}`}
                              className={cn("flex items-start gap-2 text-xs sm:text-sm font-medium", theme.bodyText)}
                            >
                              <Check size={15} className="shrink-0 mt-0.5 stroke-[2.5]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>

                    {whatsappClean ? (
                      <button
                        type="button"
                        onClick={() => handleDiscussManagement(pkg.name, pkg.priceRange)}
                        className={cn(
                          "w-full min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer",
                          theme.secondaryButton,
                          theme.ringFocus
                        )}
                      >
                        <WhatsAppIcon size={16} className="shrink-0" />
                        <span>Diskusikan Paket Ini</span>
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>

              {data.managementFootnote ? (
                <p className={cn("mt-4 text-xs sm:text-sm", theme.mutedText)}>
                  {data.managementFootnote}
                </p>
              ) : null}
            </div>
          </section>
        ) : null}
      </main>

      {/* Footer attribution */}
      <footer className={cn("py-6 text-center text-xs print:hidden", theme.sectionDivider, theme.mutedText)}>
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            Rate Card {data.year} milik {data.creatorName}
          </span>
          <Link
            href="/"
            className={cn(
              "inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-85",
              theme.cardMuted,
              theme.bodyText,
              theme.ringFocus
            )}
          >
            <BrandMark size={16} />
            <span>Dibuat gratis dengan myratecard.web.id</span>
          </Link>
        </div>
      </footer>

      {/* Floating Cart Bar */}
      {selectedItem && !summaryInView ? (
        <div
          role="region"
          aria-label="Ringkasan paket terpilih"
          className="fixed bottom-4 inset-x-0 z-40 flex justify-center pointer-events-none px-3 print:hidden"
        >
          <div className={cn("pointer-events-auto w-full max-w-[460px] px-3.5 py-2.5 flex items-center justify-between gap-3", theme.floatingBar)}>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={cn("w-10 h-10 flex items-center justify-center shrink-0", theme.floatingIcon)}>
                <ShoppingBag size={18} />
              </div>
              <div className="min-w-0">
                <p className={cn("text-xs font-bold truncate", theme.bodyText)}>
                  {selectedItem.name}
                  {activeAddons.length > 0 ? ` (+${activeAddons.length} Add-on)` : ""}
                </p>
                <p className={cn("font-mono text-base sm:text-lg font-extrabold leading-tight tabular-price", theme.bodyText)}>
                  {formatRupiah(grandTotal)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {whatsappClean ? (
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className={cn(
                    "min-h-[42px] px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
                    theme.whatsappButton,
                    theme.ringFocus
                  )}
                >
                  <WhatsAppIcon size={14} className="shrink-0" />
                  <span>WA</span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => scrollToElement("estimator-summary")}
                className={cn(
                  "min-h-[42px] px-3 py-2 text-xs font-bold inline-flex items-center gap-1 cursor-pointer",
                  whatsappClean ? theme.secondaryButton : theme.whatsappButton,
                  theme.ringFocus
                )}
              >
                <span>Estimasi</span>
                <ArrowDown size={14} />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Kosongkan pilihan"
                className={cn(
                  "min-h-[42px] w-10 flex items-center justify-center cursor-pointer",
                  theme.secondaryButton,
                  theme.ringFocus
                )}
              >
                <X size={15} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
