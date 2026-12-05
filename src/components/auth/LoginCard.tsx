"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock, Mail } from "lucide-react";
import { BrandMark, GoogleIcon } from "@/components/icons";
import { authClient } from "@/lib/auth-client";
import { sanitizeNextPath } from "@/lib/utils";

interface LoginCardProps {
  googleEnabled: boolean;
  emailEnabled: boolean;
  nextPath: string;
}

export default function LoginCard({
  googleEnabled,
  emailEnabled,
  nextPath,
}: LoginCardProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showEmailForm, setShowEmailForm] = useState(!googleEnabled && emailEnabled);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const safeCallback = sanitizeNextPath(nextPath);

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoadingGoogle(true);
    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL: safeCallback,
      });
      if (res?.error) {
        setError(res.error.message || "Gagal masuk dengan Google. Coba lagi.");
        setLoadingGoogle(false);
      }
    } catch {
      setError("Koneksi autentikasi Google gagal. Pastikan pengaturan server aktif.");
      setLoadingGoogle(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoadingEmail(true);

    try {
      if (mode === "signup") {
        const res = await authClient.signUp.email({
          name: name.trim() || email.split("@")[0],
          email: email.trim(),
          password,
          callbackURL: safeCallback,
        });
        if (res?.error) {
          setError(res.error.message || "Pendaftaran gagal. Periksa email dan kata sandi.");
          setLoadingEmail(false);
          return;
        }
      } else {
        const res = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: safeCallback,
        });
        if (res?.error) {
          setError(res.error.message || "Email atau kata sandi tidak cocok.");
          setLoadingEmail(false);
          return;
        }
      }

      router.push(safeCallback);
      router.refresh();
    } catch {
      setError("Tidak dapat menghubungi server autentikasi. Pastikan database aktif.");
      setLoadingEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413] flex flex-col justify-between px-4 py-8">
      <div className="max-w-md w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A4A46] hover:text-[#141413] transition-colors mb-8"
        >
          <ArrowLeft size={15} />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="bg-white border border-[#D4CFC4] rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2.5 mb-5">
            <BrandMark size={28} className="text-[#0F5132]" />
            <span className="font-mono text-sm font-bold tracking-tight">
              myratecard.web.id
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#141413]">
            Masuk ke Dashboard KOL
          </h1>
          <p className="mt-2 text-sm text-[#4A4A46] leading-relaxed">
            Login untuk membuat dan mengelola halaman rate card gratis milikmu sendiri.
          </p>

          {error ? (
            <div
              role="alert"
              className="mt-5 p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <AlertCircle size={17} className="shrink-0 mt-0.5 text-red-700" />
              <span>{error}</span>
            </div>
          ) : null}

          <div className="mt-6 space-y-4">
            {googleEnabled ? (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={loadingGoogle}
                  onClick={handleGoogleSignIn}
                  className="w-full min-h-[48px] px-4 py-3 bg-[#141413] hover:bg-[#2B2B28] disabled:opacity-60 text-white font-bold text-sm rounded-xl inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2"
                >
                  {loadingGoogle ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <GoogleIcon size={18} />
                  )}
                  <span>
                    {loadingGoogle ? "Mengarahkan ke Google..." : "Lanjutkan dengan Google"}
                  </span>
                </button>
                {!emailEnabled ? (
                  <p className="text-xs text-[#4A4A46] text-center leading-relaxed">
                    Gunakan akun Google untuk masuk atau membuat rate card baru.
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#FEF4E6] border border-[#E6C79C] text-[#5C3A0B] text-xs leading-relaxed">
                <strong>Info Server:</strong> Tombol login Google akan aktif otomatis setelah{" "}
                <code className="font-mono bg-white/70 px-1 rounded">GOOGLE_CLIENT_ID</code> dan{" "}
                <code className="font-mono bg-white/70 px-1 rounded">GOOGLE_CLIENT_SECRET</code>{" "}
                diisi di <code className="font-mono bg-white/70 px-1 rounded">.env</code>.
              </div>
            )}

            {googleEnabled && emailEnabled ? (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowEmailForm((prev) => !prev)}
                  className="text-xs font-semibold text-[#4A4A46] hover:text-[#141413] underline cursor-pointer"
                >
                  {showEmailForm
                    ? "Sembunyikan login email"
                    : "Atau masuk menggunakan email & kata sandi"}
                </button>
              </div>
            ) : null}

            {emailEnabled && showEmailForm ? (
              <form
                onSubmit={handleEmailSubmit}
                className="pt-4 border-t border-[#E6E2D8] space-y-3.5"
              >
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2EFE9] rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setMode("signin")}
                    className={`min-h-[36px] rounded-lg cursor-pointer transition-colors ${
                      mode === "signin"
                        ? "bg-white text-[#141413] shadow-xs"
                        : "text-[#4A4A46] hover:text-[#141413]"
                    }`}
                  >
                    Masuk
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className={`min-h-[36px] rounded-lg cursor-pointer transition-colors ${
                      mode === "signup"
                        ? "bg-white text-[#141413] shadow-xs"
                        : "text-[#4A4A46] hover:text-[#141413]"
                    }`}
                  >
                    Daftar Baru
                  </button>
                </div>

                {mode === "signup" ? (
                  <div>
                    <label
                      htmlFor="login-name"
                      className="block text-xs font-bold text-[#141413] mb-1.5"
                    >
                      Nama Lengkap / Nama Kreator
                    </label>
                    <input
                      id="login-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Mis. Nadia Putri"
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#C6C0B4] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                    />
                  </div>
                ) : null}

                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-bold text-[#141413] mb-1.5"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B675E]"
                    />
                    <input
                      id="login-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 bg-white border border-[#C6C0B4] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-bold text-[#141413] mb-1.5"
                  >
                    Kata Sandi (minimal 8 karakter)
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B675E]"
                    />
                    <input
                      id="login-password"
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimal 8 karakter"
                      className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 bg-white border border-[#C6C0B4] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loadingEmail}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#0F5132] hover:bg-[#0B3F27] disabled:opacity-60 text-white font-bold text-sm rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {loadingEmail ? <Loader2 size={16} className="animate-spin" /> : null}
                  <span>
                    {mode === "signup" ? "Buat Akun & Masuk" : "Masuk dengan Email"}
                  </span>
                </button>
              </form>
            ) : null}
          </div>

          <p className="mt-6 text-[11px] text-[#5E5B54] leading-relaxed">
            Dengan masuk, kamu menyetujui{" "}
            <Link href="/terms" className="underline hover:text-[#141413]">
              Ketentuan Layanan
            </Link>{" "}
            dan{" "}
            <Link href="/privacy" className="underline hover:text-[#141413]">
              Kebijakan Privasi
            </Link>{" "}
            MyRateCard.
          </p>
        </div>
      </div>

      <p className="text-center text-xs text-[#6B675E] mt-8">
        Gratis untuk kreator &amp; KOL Indonesia.
      </p>
    </div>
  );
}
