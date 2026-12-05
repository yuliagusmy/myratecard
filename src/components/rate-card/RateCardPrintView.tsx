"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ExternalLink, MapPin, Printer } from "lucide-react";
import type { RateCardData, ThemeId } from "@/types/rate-card";
import { getThemeTokens } from "@/lib/themes";
import {
  cn,
  formatAddonDisplayPrice,
  formatRupiah,
  getDisplayHost,
  getInitials,
  isSafeAvatarSrc,
  sanitizeWhatsappNumber,
} from "@/lib/utils";

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

interface RateCardPrintViewProps {
  data: RateCardData;
  themeOverride?: ThemeId;
}

export default function RateCardPrintView({
  data,
  themeOverride,
}: RateCardPrintViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const theme = getThemeTokens(themeOverride ?? data.theme);
  const host = getDisplayHost();
  const publicDisplayUrl = `${host}/${data.username}`;
  const whatsappClean = sanitizeWhatsappNumber(data.whatsappNumber);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const updateScale = () => {
      const width = node.clientWidth;
      if (width > 0) setScale(Math.min(1, width / A4_WIDTH_PX));
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scaledStyle =
    scale < 1
      ? {
          width: Math.round(A4_WIDTH_PX * scale),
          height: Math.round(A4_HEIGHT_PX * scale),
        }
      : undefined;

  const innerStyle =
    scale < 1
      ? {
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: A4_WIDTH_PX,
          height: A4_HEIGHT_PX,
        }
      : undefined;

  return (
    <div className="min-h-screen bg-neutral-100 py-6 px-3 sm:px-6 flex flex-col items-center gap-6 print:p-0 print:gap-0 print:bg-white">
      {/* Screen-only toolbar */}
      <div className="w-full max-w-[794px] flex flex-wrap items-center justify-between gap-3 bg-white border border-neutral-300 rounded-xl p-3 shadow-sm print:hidden">
        <Link
          href={`/${data.username}`}
          className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold text-xs rounded-lg border border-neutral-300 transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Kembali ke Rate Card</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-neutral-600">
            Pilih &quot;Simpan sebagai PDF&quot; pada dialog cetak
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#141413] hover:bg-[#2B2B28] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            <Printer size={15} />
            <span>Cetak / Simpan PDF A4</span>
          </button>
        </div>
      </div>

      {/* Responsive A4 Preview Container */}
      <div
        ref={containerRef}
        className="w-full max-w-[794px] flex flex-col items-center gap-6 print:max-w-none print:w-auto print:gap-0"
      >
        {/* PAGE 1: MEDIA KIT & AUDIENS */}
        <div
          style={scaledStyle}
          className="relative overflow-hidden print:!w-auto print:!h-auto print:!overflow-visible"
        >
          <div
            style={innerStyle}
            className="print:!transform-none print:!w-auto print:!h-auto"
          >
            <article
              className={cn(
                "rate-card-sheet w-[210mm] h-[297mm] p-[11mm] flex flex-col justify-between border shadow-md print:border-0",
                theme.printPage1Bg,
                theme.printBorder
              )}
            >
              <div className="space-y-4">
                {/* Top bar */}
                <div className={cn("flex items-center justify-between gap-3 pb-2.5 border-b", theme.printBorder)}>
                  <span className={cn("px-3 py-1 font-mono text-xs font-bold uppercase", theme.badgeSoft)}>
                    Media Kit &amp; Rate Card {data.year}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-xs font-bold">
                    {data.instagramHandle ? <span>{data.instagramHandle}</span> : null}
                    <span className="underline">{publicDisplayUrl}</span>
                  </div>
                </div>

                {/* Creator hero */}
                <div className="grid grid-cols-12 gap-5 items-stretch">
                  <div className={cn("col-span-4 p-3 flex flex-col justify-between", theme.printAccentCard)}>
                    <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-current/15">
                      <span className="font-mono text-[10px] font-bold uppercase">
                        CREATOR {data.year}
                      </span>
                      <span className="font-mono text-[10px] truncate">
                        {data.instagramHandle}
                      </span>
                    </div>

                    <div className="w-full h-[210px] rounded-xl overflow-hidden bg-black/10 flex items-center justify-center">
                      {data.avatarUrl && isSafeAvatarSrc(data.avatarUrl) ? (
                        <img
                          src={data.avatarUrl}
                          alt={data.creatorName}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <span className="text-4xl font-bold">
                          {getInitials(data.creatorName)}
                        </span>
                      )}
                    </div>

                    <div className={cn("mt-2.5 flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold", theme.printCard)}>
                      <MapPin size={12} className="shrink-0" />
                      <span className="truncate">{data.location}</span>
                    </div>
                  </div>

                  <div className="col-span-8 flex flex-col justify-between gap-3">
                    <div>
                      <h1 className={cn("text-[34px] font-extrabold leading-[1.08]", theme.headingFont)}>
                        {data.creatorName}
                      </h1>
                      <p className="mt-1 text-base font-bold opacity-85">
                        {data.creatorRole}
                      </p>
                      {data.about ? (
                        <p className={cn("mt-2.5 text-[12.5px] leading-relaxed p-3", theme.printCard)}>
                          {data.about}
                        </p>
                      ) : null}
                    </div>

                    {data.audienceStrength ? (
                      <div className={cn("p-3", theme.printAccentCard)}>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">
                          Kekuatan Audiens
                        </p>
                        <p className="text-[12px] font-semibold leading-snug">
                          {data.audienceStrength}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Metrics */}
                {data.metrics.length > 0 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
                        Audiens &amp; Insight Media Sosial
                      </h2>
                      <div className="flex items-center gap-1.5">
                        {data.stableViewsRange ? (
                          <span className={cn("px-2 py-0.5 font-mono text-[10px] font-bold", theme.printCard)}>
                            Stabil: {data.stableViewsRange}
                          </span>
                        ) : null}
                        {data.threadsFollowers ? (
                          <span className={cn("px-2 py-0.5 font-mono text-[10px] font-bold", theme.printCard)}>
                            Threads: {data.threadsFollowers}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-3">
                      {data.metrics.slice(0, 4).map((metric, idx) => (
                        <div
                          key={metric.id}
                          className={cn(
                            "p-3",
                            idx === 3 ? theme.printAccentCard : theme.printCard
                          )}
                        >
                          <p className="font-mono text-2xl font-extrabold leading-none">
                            {metric.value}
                          </p>
                          <p className="mt-1.5 text-[11px] font-bold leading-tight">
                            {metric.label}
                          </p>
                          {metric.note ? (
                            <p className="mt-1 font-mono text-[9.5px] opacity-80">
                              ({metric.note})
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {data.tiktokProof ? (
                      <div className={cn("px-3 py-1.5 flex items-center justify-between font-mono text-[10.5px] font-bold", theme.printAccentCard)}>
                        <span>TikTok ({data.tiktokHandle || data.instagramHandle}): {data.tiktokProof}</span>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {/* Past Collaborations */}
                {data.pastCollaborations.length > 0 ? (
                  <div className={cn("p-3.5", theme.printCard)}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                      Kolaborasi Terdahulu
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {data.pastCollaborations.map((brand) => (
                        <span
                          key={brand}
                          className={cn("px-2.5 py-1 text-[11px] font-bold", theme.printAccentCard)}
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Verified Reels */}
                {data.verifiedReels.length > 0 ? (
                  <div className={cn("p-3.5", theme.printCard)}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                      Bukti Konten Terverifikasi
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {data.verifiedReels.slice(0, 4).map((reel) => (
                        <a
                          key={reel.id}
                          href={reel.url}
                          className={cn("p-2.5 flex items-center justify-between gap-2", theme.printAccentCard)}
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-[11px] font-bold truncate">
                              {reel.metric}
                            </p>
                            <p className="text-[11px] font-bold truncate">{reel.brand}</p>
                            <p className="text-[10px] opacity-80 truncate">{reel.title}</p>
                          </div>
                          <ExternalLink size={12} className="shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Footer Page 1 */}
              <div className={cn("pt-2.5 border-t flex items-center justify-between font-mono text-[11px] font-bold", theme.printBorder)}>
                <span>
                  Media Kit &amp; Rate Card {data.year} | {data.instagramHandle || data.creatorName}
                </span>
                <span>Dibuat dengan myratecard.web.id | Halaman 1 / 2</span>
              </div>
            </article>
          </div>
        </div>

        {/* PAGE 2: PRICING, BUNDLES, ADD-ONS & BOOKING */}
        <div
          style={scaledStyle}
          className="relative overflow-hidden print:!w-auto print:!h-auto print:!overflow-visible"
        >
          <div
            style={innerStyle}
            className="print:!transform-none print:!w-auto print:!h-auto"
          >
            <article
              className={cn(
                "rate-card-sheet w-[210mm] h-[297mm] p-[10mm] flex flex-col justify-between border shadow-md print:border-0",
                theme.printPage2Bg,
                theme.printBorder
              )}
            >
              <div className="space-y-3.5">
                {/* Top bar */}
                <div className={cn("flex items-center justify-between gap-3 pb-2 border-b", theme.printBorder)}>
                  <span className={cn("px-3 py-1 font-mono text-xs font-bold uppercase", theme.badgeSoft)}>
                    Official Rate Card {data.year}
                  </span>
                  <span className="font-mono text-[11px] font-bold">
                    {data.creatorName}
                  </span>
                </div>

                {/* Single Services */}
                {data.singleServices.length > 0 ? (
                  <div>
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      01 / Layanan Satuan
                    </h2>
                    <div className="space-y-1.5">
                      {data.singleServices.slice(0, 6).map((service) => (
                        <div
                          key={service.id}
                          className={cn("px-3 py-1.5 flex items-center justify-between gap-3", theme.printCard)}
                        >
                          <div className="min-w-0">
                            <span className="text-xs font-bold">{service.name}</span>
                            {service.detail ? (
                              <span className="text-[11px] opacity-80 ml-2">
                                ({service.detail})
                              </span>
                            ) : null}
                          </div>
                          <span className={cn("shrink-0 px-2.5 py-0.5 font-mono text-xs font-bold", theme.badgePrice)}>
                            {formatRupiah(service.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Bundles */}
                {data.bundles.length > 0 ? (
                  <div>
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      02 / Paket Bundling
                    </h2>
                    <div className="grid grid-cols-3 gap-2.5">
                      {data.bundles.slice(0, 3).map((bundle) => (
                        <div
                          key={bundle.id}
                          className={cn(
                            "p-3 flex flex-col justify-between",
                            bundle.badge ? theme.printAccentCard : theme.printCard
                          )}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-1 mb-1">
                              <h3 className="text-sm font-bold">{bundle.name}</h3>
                              {bundle.badge ? (
                                <span className={cn("px-1.5 py-0.5 font-mono text-[9px] font-bold", theme.badgeSolid)}>
                                  {bundle.badge}
                                </span>
                              ) : null}
                            </div>
                            <p className="font-mono text-xl font-extrabold leading-none">
                              {formatRupiah(bundle.price)}
                            </p>
                            {bundle.normalPrice && bundle.normalPrice > bundle.price ? (
                              <p className="mt-1 font-mono text-[10px] opacity-80">
                                <span className="line-through">
                                  {formatRupiah(bundle.normalPrice)}
                                </span>{" "}
                                (Hemat {formatRupiah(bundle.normalPrice - bundle.price)})
                              </p>
                            ) : null}
                            <ul className="mt-2 space-y-1">
                              {bundle.features?.slice(0, 5).map((f, idx) => (
                                <li key={`${bundle.id}-pf-${idx}`} className="flex items-start gap-1 text-[10px] font-semibold leading-tight">
                                  <Check size={11} className="shrink-0 mt-0.5" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Addons & Terms */}
                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-6 space-y-1.5">
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      03 / Add-Ons Opsional
                    </h2>
                    {data.addons.slice(0, 4).map((addon) => (
                      <div
                        key={addon.id}
                        className={cn("p-2 flex items-center justify-between gap-2", theme.printCard)}
                      >
                        <span className="text-[11px] font-bold leading-tight">
                          {addon.name}
                        </span>
                        <span className={cn("shrink-0 px-2 py-0.5 font-mono text-[10px] font-bold", theme.badgeSoft)}>
                          {formatAddonDisplayPrice(addon)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className={cn("col-span-6 p-3", theme.printCard)}>
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      Ketentuan Kerja Sama
                    </h2>
                    <ol className="list-decimal list-inside space-y-1 text-[10.5px] leading-snug">
                      {data.terms.slice(0, 5).map((term, idx) => (
                        <li key={`pt-${idx}`}>{term}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Management Packages */}
                {data.showManagement && data.managementPackages.length > 0 ? (
                  <div>
                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      04 / {data.managementTitle || "Jasa Tambahan"}
                    </h2>
                    <div className="grid grid-cols-3 gap-2.5">
                      {data.managementPackages.slice(0, 3).map((pkg) => (
                        <div
                          key={pkg.id}
                          className={cn("p-2.5", pkg.badge ? theme.printAccentCard : theme.printCard)}
                        >
                          <p className="text-xs font-bold">{pkg.name}</p>
                          <p className="font-mono text-[10px] font-bold mt-1">{pkg.priceRange}</p>
                          <p className="mt-1 text-[10px] opacity-85 leading-snug line-clamp-3">
                            {pkg.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Bottom CTA Bar */}
              <div className="space-y-1.5">
                <div className={cn("px-4 py-3 flex items-center justify-between gap-3", theme.printBanner)}>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase opacity-80">
                      Booking &amp; Kolaborasi
                    </p>
                    <p className="text-xs font-semibold">
                      Hitung estimasi langsung di web atau hubungi kontak di samping.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono text-[10.5px] font-bold">
                    {whatsappClean ? (
                      <span className="px-2.5 py-1.5 bg-white text-black rounded-lg">
                        WA: +{whatsappClean}
                      </span>
                    ) : null}
                    {data.instagramHandle ? (
                      <span className="px-2.5 py-1.5 bg-white/15 text-white rounded-lg border border-white/30">
                        IG: {data.instagramHandle}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>Kalkulator Interaktif: {publicDisplayUrl}</span>
                  <span>myratecard.web.id | Halaman 2 / 2</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
