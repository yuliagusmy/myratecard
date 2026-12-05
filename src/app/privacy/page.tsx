import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Kebijakan Privasi",
};

export default function PrivacyPage() {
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
          Kebijakan Privasi MyRateCard
        </h1>

        <div className="space-y-4 text-sm text-[#3A3A36] leading-relaxed">
          <p>
            MyRateCard (myratecard.web.id) menghormati privasi setiap pengguna dan kreator yang menggunakan layanan kami untuk membuat halaman rate card dan media kit.
          </p>
          <h2 className="text-base font-extrabold text-[#141413]">
            1. Data yang Kami Kumpulkan
          </h2>
          <p>
            Saat kamu masuk menggunakan Google OAuth, kami hanya menerima nama, alamat email, dan foto profil dasar dari akun Google kamu untuk membuat akun dan sesi login. Data profil kreator, tarif, insight, tautan media sosial, dan foto yang kamu unggah di dashboard disimpan sesuai input yang kamu berikan.
          </p>
          <h2 className="text-base font-extrabold text-[#141413]">
            2. Penggunaan Data
          </h2>
          <p>
            Data rate card yang berstatus Publik akan ditampilkan pada halaman myratecard.web.id/[username] agar dapat dilihat oleh calon brand dan agensi. Kami tidak menjual data pengguna kepada pihak ketiga.
          </p>
          <h2 className="text-base font-extrabold text-[#141413]">
            3. Kendali &amp; Penghapusan Data
          </h2>
          <p>
            Kamu dapat mengubah, menyembunyikan (mode Draft), atau memperbarui seluruh informasi rate card kapan saja melalui Dashboard. Untuk permintaan penghapusan akun permanen, silakan hubungi pengelola myratecard.web.id.
          </p>
        </div>
      </div>
    </div>
  );
}
