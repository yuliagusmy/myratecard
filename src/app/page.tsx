import { headers } from "next/headers";
import Link from "next/link";
import {
  Calculator,
  Coffee,
  FileText,
  Palette,
  Share2,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { THEME_LIST } from "@/lib/themes";
import { getDonateUrl } from "@/lib/utils";
import { BrandMark } from "@/components/icons";
import ThemeShowcaseCard from "@/components/landing/ThemeShowcaseCard";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Masuk dengan akun Google",
    detail:
      "Tanpa formulir pendaftaran panjang. Setelah login, sistem langsung menyiapkan draft rate card pertama kamu.",
  },
  {
    step: "02",
    title: "Isi profil, insight, dan daftar tarif",
    detail:
      "Unggah foto profil, masukkan angka performa, layanan satuan, paket bundling, add-on (Rp atau %), hingga ketentuan kerja sama.",
  },
  {
    step: "03",
    title: "Pilih tema yang cocok dengan niche KOL",
    detail:
      "Tersedia 10 tema siap pakai: Clean Editorial, Neobrutalism, Swiss Grid, Noir Luxury, Atelier Beauty, Pastel Pop, Obsidian Tech, Warm Zine, Matcha Studio, dan Botanical Calm.",
  },
  {
    step: "04",
    title: "Bagikan link atau simpan jadi PDF A4",
    detail:
      "Pasang myratecard.web.id/namamu di bio Instagram atau kirim langsung ke brand. Brand bisa menghitung paket dan langsung chat ke WhatsApp kamu.",
  },
];

export default async function HomePage() {
  let isLoggedIn = false;
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    isLoggedIn = Boolean(session?.user);
  } catch {
    isLoggedIn = false;
  }

  const donateUrl = getDonateUrl();

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413] flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur border-b border-[#DCD8CF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[#0F5132] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] rounded-lg"
          >
            <BrandMark size={26} />
            <span className="font-mono text-sm font-bold text-[#141413] tracking-tight">
              myratecard.web.id
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="flex items-center gap-2 sm:gap-4">
            <a
              href="#tema"
              className="hidden sm:inline-block text-xs sm:text-sm font-semibold text-[#4A4A46] hover:text-[#141413] transition-colors"
            >
              Tema KOL
            </a>
            <Link
              href="/demo"
              className="text-xs sm:text-sm font-semibold text-[#4A4A46] hover:text-[#141413] transition-colors"
            >
              Demo
            </Link>
            <Link
              href={isLoggedIn ? "/dashboard" : "/login"}
              className="min-h-[40px] px-4 py-2 bg-[#141413] hover:bg-[#2B2B28] text-white text-xs sm:text-sm font-bold rounded-xl inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2"
            >
              {isLoggedIn ? "Buka Dashboard" : "Masuk Gratis"}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EAF3EE] text-[#0F5132] border border-[#BFD7C9] rounded-lg font-mono text-xs font-bold">
                <span>GRATIS UNTUK KREATOR &amp; KOL</span>
              </div>

              <h1 className="text-[clamp(2.1rem,5.5vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-[#141413]">
                Satu link rate card rapi untuk setiap tawaran brand.
              </h1>

              <p className="text-base sm:text-lg text-[#4A4A46] leading-relaxed max-w-xl">
                Login dengan Google, isi tarif dan insight akun kamu, pilih tema sesuai niche KOL, lalu bagikan link{" "}
                <span className="font-mono font-bold text-[#141413]">
                  myratecard.web.id/namamu
                </span>{" "}
                lengkap dengan kalkulator estimasi WhatsApp dan cetak PDF A4.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href={isLoggedIn ? "/dashboard" : "/login"}
                  className="min-h-[48px] px-6 py-3 bg-[#0F5132] hover:bg-[#0B3F27] text-white text-sm font-bold rounded-xl inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2"
                >
                  {isLoggedIn ? "Kelola Rate Card Kamu" : "Buat Rate Card dengan Google"}
                </Link>
                <Link
                  href="/demo"
                  className="min-h-[48px] px-6 py-3 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#BDB7AA] text-sm font-bold rounded-xl inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2"
                >
                  Coba Demo Interaktif
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ThemeShowcaseCard />
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-14 sm:py-20 bg-white border-y border-[#DCD8CF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F5132] mb-2">
                Dibuat khusus untuk alur kerja KOL Indonesia
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Bukan sekadar daftar harga statis. Brand bisa langsung hitung paket dan booking.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center">
                  <Calculator size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold">Kalkulator Paket &amp; Add-On Otomatis</h3>
                <p className="text-sm text-[#4A4A46] leading-relaxed">
                  Brand cukup klik layanan satuan atau paket bundling, centang add-on seperti Ads Usage Rights (+50%) atau Pin Reels, lalu total estimasi langsung terhitung otomatis beserta pesan WhatsApp yang rapi.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center">
                  <Palette size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold">10 Tema Niche KOL + Template Starter</h3>
                <p className="text-sm text-[#4A4A46] leading-relaxed">
                  Mulai dari Clean Editorial, Swiss Grid yang presisi, Noir Luxury yang elegan, Neobrutalism &amp; Pastel Pop yang berani, hingga tema Beauty, Tech, Food, Matcha, dan Wellness.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center">
                  <FileText size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold">Siap Cetak PDF A4 (2 Halaman)</h3>
                <p className="text-sm text-[#4A4A46] leading-relaxed">
                  Jika agensi meminta lampiran PDF, cukup buka tombol Cetak PDF dari halaman rate card kamu. Layout 2 halaman A4 (Media Kit + Daftar Tarif) tersusun otomatis mengikuti tema yang dipilih.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center">
                  <Share2 size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold">Update Sekali, Link Tetap Sama</h3>
                <p className="text-sm text-[#4A4A46] leading-relaxed">
                  Naikkan tarif atau perbarui jumlah followers kapan saja dari dashboard tanpa perlu desain ulang Canva atau mengirim ulang file ke banyak kontak.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Theme Directory */}
        <section id="tema" className="py-14 sm:py-20 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F5132] mb-2">
                  Pilihan Tema
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  1 Tema Default + 9 Tema Gaya &amp; Niche KOL
                </h2>
              </div>
              <Link
                href="/demo"
                className="text-sm font-bold text-[#0F5132] hover:underline"
              >
                Coba ganti semua tema di halaman demo
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {THEME_LIST.map((t) => (
                <div
                  key={t.id}
                  className="p-4 sm:p-5 bg-white border border-[#D4CFC4] rounded-2xl flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div
                      className={cn(
                        "p-3 border border-black/15 flex items-center justify-between gap-2",
                        t.previewRadiusClass
                      )}
                      style={{ backgroundColor: t.swatches[0] }}
                    >
                      <span
                        className={cn(
                          "px-2 py-0.5 font-mono text-[10px] font-bold uppercase",
                          t.previewRadiusClass === "rounded-none" ? "rounded-none" : "rounded"
                        )}
                        style={{
                          backgroundColor: t.swatches[2],
                          color: t.badgeOnSwatchDarkText ? "#0E0D0C" : "#FFFFFF",
                        }}
                      >
                        {t.id === "default" ? "DEFAULT" : t.id.toUpperCase()}
                      </span>
                      <div className="flex items-center gap-1">
                        {t.swatches.map((hex, i) => (
                          <span
                            key={`${t.id}-dot-${i}`}
                            className="w-3.5 h-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] font-bold text-[#0F5132]">
                        {t.nicheLabel}
                      </span>
                      <h3 className={cn("text-base font-extrabold mt-0.5", t.headingFont)}>
                        {t.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A4A46] mt-1 leading-relaxed">
                        {t.tagline}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/demo?theme=${t.id}`}
                    className="text-xs font-bold text-[#141413] underline underline-offset-4 hover:text-[#0F5132] w-fit"
                  >
                    Lihat di Demo
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Real 4-step workflow */}
        <section className="py-14 sm:py-20 bg-white border-t border-[#DCD8CF]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F5132] mb-2">
                Alur Pembuatan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Dari login sampai link siap pasang di bio
              </h2>
            </div>

            <div className="divide-y divide-[#E2DDD4] border-y border-[#E2DDD4]">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-sm font-bold text-[#0F5132]">
                    {item.step}
                  </span>
                  <div className="sm:col-span-10 space-y-1">
                    <h3 className="text-base font-extrabold">{item.title}</h3>
                    <p className="text-sm text-[#4A4A46] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#141413] text-white">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold">
                  Siap punya halaman rate card sendiri?
                </h3>
                <p className="text-sm text-neutral-300">
                  Gratis digunakan untuk kreator, nano/micro KOL, maupun talent lokal.
                </p>
              </div>
              <Link
                href={isLoggedIn ? "/dashboard" : "/login"}
                className="shrink-0 min-h-[46px] px-5 py-2.5 bg-[#A3E635] hover:bg-[#86EFAC] text-black font-bold text-sm rounded-xl inline-flex items-center justify-center transition-colors"
              >
                {isLoggedIn ? "Ke Dashboard" : "Mulai Sekarang"}
              </Link>
            </div>

            {donateUrl ? (
              <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-[#D4CFC4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center shrink-0">
                    <Coffee size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#141413]">
                      Dukung Operasional Server Gratis
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A4A46] mt-0.5 leading-relaxed">
                      MyRateCard gratis untuk semua kreator. Jika terbantu, kamu bisa ikut patungan biaya domain dan server lewat Trakteer.
                    </p>
                  </div>
                </div>
                <a
                  href={donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 min-h-[42px] px-4 py-2 bg-white hover:bg-[#EAF3EE] text-[#141413] border border-[#BDB7AA] text-xs sm:text-sm font-bold rounded-xl inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]"
                >
                  <Coffee size={15} aria-hidden="true" />
                  <span>Dukung via Trakteer</span>
                </a>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      {/* Clean Honest Footer */}
      <footer className="py-8 bg-[#F8F7F4] border-t border-[#DCD8CF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A4A46]">
          <div className="flex items-center gap-2 font-mono font-bold text-[#141413]">
            <BrandMark size={18} className="text-[#0F5132]" />
            <span>myratecard.web.id</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <Link href="/demo" className="hover:text-[#141413] transition-colors">
              Demo Interaktif
            </Link>
            {donateUrl ? (
              <a
                href={donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141413] transition-colors"
              >
                Dukung Server
              </a>
            ) : null}
            <Link href="/login" className="hover:text-[#141413] transition-colors">
              Masuk
            </Link>
            <Link href="/privacy" className="hover:text-[#141413] transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-[#141413] transition-colors">
              Ketentuan Layanan
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
