import Link from "next/link";
import { BrandMark } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-[#D4CFC4] rounded-2xl p-8 text-center space-y-4">
        <div className="inline-flex items-center justify-center text-[#0F5132]">
          <BrandMark size={32} />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          Halaman Rate Card Tidak Ditemukan
        </h1>
        <p className="text-sm text-[#4A4A46] leading-relaxed">
          Username ini belum terdaftar atau sedang dalam mode draft oleh pemiliknya.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-2">
          <Link
            href="/"
            className="min-h-[42px] px-4 py-2 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center justify-center"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/login"
            className="min-h-[42px] px-4 py-2 bg-[#EAF3EE] text-[#0F5132] border border-[#BFD7C9] text-xs font-bold rounded-xl inline-flex items-center justify-center"
          >
            Klaim Username Ini
          </Link>
        </div>
      </div>
    </div>
  );
}
