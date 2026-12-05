import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Ketentuan Layanan",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413] py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white border border-[#D4CFC4] rounded-2xl p-6 sm:p-10 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A4A46] hover:text-[#141413]"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Beranda</span>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Ketentuan Layanan MyRateCard
        </h1>

        <div className="space-y-4 text-sm text-[#3A3A36] leading-relaxed">
          <p>
            Dengan membuat akun dan menggunakan myratecard.web.id, kamu menyetujui ketentuan penggunaan berikut:
          </p>
          <h2 className="text-base font-extrabold text-[#141413]">
            1. Penggunaan Layanan Gratis
          </h2>
          <p>
            Layanan pembuatan halaman rate card dan media kit di myratecard.web.id saat ini disediakan secara gratis untuk kreator dan KOL.
          </p>
          <h2 className="text-base font-extrabold text-[#141413]">
            2. Tanggung Jawab Konten
          </h2>
          <p>
            Setiap pengguna bertanggung jawab penuh atas keakuratan angka insight, tarif, foto profil, tautan konten, dan kesepakatan kerja sama dengan pihak brand atau klien. MyRateCard hanya menyediakan halaman tampilan dan kalkulator estimasi, bukan perantara transaksi.
          </p>
          <h2 className="text-base font-extrabold text-[#141413]">
            3. Larangan Penyalahgunaan
          </h2>
          <p>
            Dilarang mengklaim username untuk penipuan, menyamar sebagai pihak lain, atau mengunggah konten yang melanggar hukum yang berlaku di Indonesia. Pengelola berhak menonaktifkan halaman yang melanggar ketentuan ini.
          </p>
        </div>
      </div>
    </div>
  );
}
