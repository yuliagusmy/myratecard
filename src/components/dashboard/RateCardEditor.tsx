"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  ImagePlus,
  Loader2,
  LogOut,
  MessageCircle,
  Palette,
  Plus,
  Save,
  Shield,
  Tag,
  Trash2,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { NICHE_PRESETS, createStarterRateCard } from "@/lib/presets";
import { THEME_LIST, THEME_MOOD_LABELS, type ThemeMood } from "@/lib/themes";
import {
  cn,
  createClientId,
  formatRupiah,
  getDisplayHost,
  getDonateUrl,
  getInitials,
  getPublicRateCardUrl,
} from "@/lib/utils";
import type { NicheId, RateCardData } from "@/types/rate-card";
import { BrandMark } from "@/components/icons";
import RateCardView from "@/components/rate-card/RateCardView";

interface RateCardEditorProps {
  initialData: RateCardData;
  initialStats?: {
    viewCount: number;
    waClickCount: number;
  };
  userEmail: string;
  userName: string;
  isAdmin?: boolean;
}

type EditorTab = "profile" | "theme" | "insights" | "pricing" | "management";

const TABS: { id: EditorTab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "profile", label: "Profil & Link", icon: User },
  { id: "theme", label: "Tema & Niche", icon: Palette },
  { id: "insights", label: "Insight & Bukti", icon: TrendingUp },
  { id: "pricing", label: "Tarif & Paket", icon: Tag },
  { id: "management", label: "Jasa Bulanan", icon: Briefcase },
];

const inputClass =
  "w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#C6C0B4] rounded-xl text-[#141413] placeholder:text-[#7A756B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]";

const textareaClass =
  "w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6C0B4] rounded-xl text-[#141413] placeholder:text-[#7A756B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]";

export default function RateCardEditor({
  initialData,
  initialStats = { viewCount: 0, waClickCount: 0 },
  userEmail,
  userName,
  isAdmin = false,
}: RateCardEditorProps) {
  const router = useRouter();
  const [form, setForm] = useState<RateCardData>(initialData);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(JSON.stringify(initialData));
  const [activeTab, setActiveTab] = useState<EditorTab>("profile");
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [themeMoodFilter, setThemeMoodFilter] = useState<"all" | ThemeMood>("all");
  const [newCollab, setNewCollab] = useState("");
  const [newTerm, setNewTerm] = useState("");
  const [checkedUsernameResult, setCheckedUsernameResult] = useState<{
    username: string;
    checking: boolean;
    available: boolean;
    reason?: string;
  }>({ username: initialData.username, checking: false, available: true });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const saveStateRef = useRef<{
    isDirty: boolean;
    saving: boolean;
    available: boolean;
    save: () => void;
  }>({
    isDirty: false,
    saving: false,
    available: true,
    save: () => {},
  });

  const isDirty = JSON.stringify(form) !== savedSnapshot;
  const host = getDisplayHost();
  const donateUrl = getDonateUrl();
  const savedUsername = JSON.parse(savedSnapshot).username as string;
  const trimmedUsername = form.username.trim().toLowerCase();

  const usernameStatus =
    !trimmedUsername || trimmedUsername === savedUsername
      ? { checking: false, available: true, reason: undefined }
      : checkedUsernameResult.username === trimmedUsername
        ? checkedUsernameResult
        : { checking: true, available: true, reason: undefined };

  useEffect(() => {
    if (!trimmedUsername || trimmedUsername === savedUsername) {
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/username/check?username=${encodeURIComponent(trimmedUsername)}`
        );
        const json = await res.json();
        if (!cancelled) {
          setCheckedUsernameResult({
            username: trimmedUsername,
            checking: false,
            available: Boolean(json.available),
            reason: json.reason,
          });
        }
      } catch {
        if (!cancelled) {
          setCheckedUsernameResult({
            username: trimmedUsername,
            checking: false,
            available: true,
          });
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmedUsername, savedUsername]);

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/rate-card", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        const firstFieldError = json.fieldErrors
          ? Object.values(json.fieldErrors as Record<string, string[]>)
              .flat()
              .find(Boolean)
          : null;
        setStatusMessage({
          type: "error",
          text: firstFieldError || json.error || "Gagal menyimpan perubahan.",
        });
        setSaving(false);
        return;
      }

      setForm(json.data);
      setSavedSnapshot(JSON.stringify(json.data));
      setStatusMessage({
        type: "success",
        text: "Perubahan disimpan. Halaman publik kamu langsung diperbarui.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Koneksi gagal saat menyimpan. Coba lagi sebentar.",
      });
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    saveStateRef.current = {
      isDirty,
      saving,
      available: usernameStatus.available,
      save: handleSave,
    };
  });

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!saveStateRef.current.isDirty) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowPreview(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        const state = saveStateRef.current;
        if (state.isDirty && !state.saving && state.available) {
          state.save();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setStatusMessage(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: json.error || "Gagal mengunggah foto profil.",
        });
      } else {
        setForm((prev) => ({ ...prev, avatarUrl: json.url }));
        setStatusMessage({
          type: "success",
          text: "Foto profil diunggah. Klik Simpan Perubahan untuk memublikasikan.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Gagal mengunggah foto profil.",
      });
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleCopyPublicUrl = async () => {
    try {
      await navigator.clipboard.writeText(getPublicRateCardUrl(savedUsername));
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleApplyNichePreset = (niche: NicheId) => {
    const starter = createStarterRateCard({
      username: form.username,
      creatorName: form.creatorName,
      email: form.email,
      avatarUrl: form.avatarUrl,
      niche,
    });
    setForm((prev) => ({
      ...prev,
      niche,
      theme: starter.theme,
      creatorRole: starter.creatorRole,
      singleServices: starter.singleServices,
      bundles: starter.bundles,
    }));
    setStatusMessage({
      type: "success",
      text: `Template layanan & tema untuk niche terpilih diterapkan. Kamu masih bisa mengubah semua harga lalu klik Simpan.`,
    });
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#D4CFC4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="inline-flex items-center gap-2 text-[#0F5132] shrink-0">
              <BrandMark size={24} />
              <span className="font-mono text-sm font-bold text-[#141413] hidden sm:inline">
                MyRateCard
              </span>
            </Link>

            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#F2EFE9] border border-[#D4CFC4] rounded-xl text-xs font-mono min-w-0">
              <Globe size={13} className="text-[#0F5132] shrink-0" />
              <span className="truncate font-semibold text-[#141413]">
                {host}/{savedUsername}
              </span>
              <button
                type="button"
                onClick={handleCopyPublicUrl}
                title="Salin link rate card"
                className="ml-1 px-1.5 py-0.5 bg-white hover:bg-[#EAF3EE] border border-[#C6C0B4] rounded-md text-[11px] font-sans font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                {copiedUrl ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedUrl ? "Disalin" : "Salin"}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye size={14} />
              <span>Preview</span>
            </button>

            <Link
              href={`/${savedUsername}`}
              target="_blank"
              className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">Buka Live</span>
            </Link>

            <Link
              href={`/${savedUsername}/print`}
              target="_blank"
              className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <FileText size={14} />
              <span className="hidden sm:inline">PDF A4</span>
            </Link>

            <button
              type="button"
              disabled={saving || !usernameStatus.available}
              onClick={handleSave}
              className={cn(
                "min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60",
                isDirty
                  ? "bg-[#0F5132] hover:bg-[#0B3F27] text-white"
                  : "bg-[#141413] hover:bg-[#2B2B28] text-white"
              )}
            >
              {saving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              <span>
                {saving
                  ? "Menyimpan..."
                  : isDirty
                    ? "Simpan Perubahan"
                    : "Tersimpan"}
              </span>
            </button>

            {isAdmin ? (
              <Link
                href="/admin"
                className="min-h-[38px] px-3 py-1.5 bg-[#EAF3EE] hover:bg-[#D6EBDF] text-[#0F5132] border border-[#B7D7C5] rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Shield size={14} />
                <span>Admin</span>
              </Link>
            ) : null}

            <button
              type="button"
              onClick={handleSignOut}
              title={`Keluar (${userEmail})`}
              className="min-h-[38px] px-2.5 py-1.5 bg-white hover:bg-red-50 hover:text-red-800 hover:border-red-300 text-[#4A4A46] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut size={14} />
              <span className="hidden md:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Intro Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Editor Rate Card
            </h1>
            <p className="text-xs sm:text-sm text-[#4A4A46]">
              Login sebagai <strong>{userName}</strong> ({userEmail}). Edit data di bawah lalu klik Simpan Perubahan.
            </p>
          </div>

          <label className="inline-flex items-center gap-2.5 px-3.5 py-2 bg-white border border-[#D4CFC4] rounded-xl text-xs font-bold cursor-pointer w-fit">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, isPublished: e.target.checked }))
              }
              className="w-4 h-4 accent-[#0F5132]"
            />
            <span>
              Status: {form.isPublished ? "Publik (Bisa diakses brand)" : "Draft (Disembunyikan)"}
            </span>
          </label>
        </div>

        {/* Lightweight Analytics & Keyboard Shortcut Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-white border border-[#D4CFC4] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[#4A4A46]">
                Kunjungan Rate Card
              </p>
              <p className="font-mono text-lg sm:text-xl font-extrabold text-[#141413] tabular-price">
                {initialStats.viewCount}
              </p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center shrink-0">
              <Eye size={17} aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-[#D4CFC4] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[#4A4A46]">
                Klik Pesan WhatsApp
              </p>
              <p className="font-mono text-lg sm:text-xl font-extrabold text-[#0F5132] tabular-price">
                {initialStats.waClickCount}
              </p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center shrink-0">
              <MessageCircle size={17} aria-hidden="true" />
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 bg-[#F2EFE9] border border-[#D4CFC4] rounded-xl px-4 py-3 flex items-center justify-between gap-2 text-xs text-[#4A4A46]">
            <span>Simpan cepat lewat keyboard</span>
            <kbd className="px-2 py-1 bg-white border border-[#C6C0B4] rounded font-mono text-[11px] font-bold text-[#141413]">
              Ctrl + S
            </kbd>
          </div>
        </div>

        {/* Feedback Banner */}
        {statusMessage ? (
          <div
            role="status"
            className={cn(
              "p-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3",
              statusMessage.type === "success"
                ? "bg-[#EAF3EE] border-[#0F5132] text-[#0B3F27]"
                : "bg-red-50 border-red-300 text-red-900"
            )}
          >
            <div className="flex items-center gap-2.5">
              {statusMessage.type === "success" ? (
                <CheckCircle2 size={17} className="shrink-0" />
              ) : (
                <AlertCircle size={17} className="shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              aria-label="Tutup notifikasi"
              className="p-1 rounded hover:bg-black/5 cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        ) : null}

        {/* Tabs */}
        <nav
          aria-label="Bagian editor rate card"
          className="flex overflow-x-auto gap-1.5 pb-1 border-b border-[#D4CFC4]"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "shrink-0 min-h-[42px] px-4 py-2 rounded-t-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer border-b-2",
                  active
                    ? "border-[#0F5132] text-[#0F5132] bg-white"
                    : "border-transparent text-[#4A4A46] hover:text-[#141413] hover:bg-white/60"
                )}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* TAB 1: PROFILE & LINKS */}
        {activeTab === "profile" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-6">
              {/* Username & URL */}
              <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="text-base font-extrabold">Alamat Halaman Publik</h2>
                <div className="space-y-1.5">
                  <label htmlFor="rc-username" className="block text-xs font-bold">
                    Username Link
                  </label>
                  <div className="flex items-center">
                    <span className="min-h-[42px] px-3.5 inline-flex items-center bg-[#F2EFE9] border border-r-0 border-[#C6C0B4] rounded-l-xl font-mono text-xs sm:text-sm text-[#4A4A46]">
                      {host}/
                    </span>
                    <input
                      id="rc-username"
                      type="text"
                      value={form.username}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          username: e.target.value.toLowerCase().replace(/\s+/g, ""),
                        }))
                      }
                      className="flex-1 min-h-[42px] px-3.5 py-2 text-sm font-mono bg-white border border-[#C6C0B4] rounded-r-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]"
                      placeholder="namakamu"
                    />
                  </div>
                  <div className="text-xs pt-0.5">
                    {usernameStatus.checking ? (
                      <span className="text-[#4A4A46]">Memeriksa ketersediaan...</span>
                    ) : usernameStatus.available ? (
                      <span className="text-[#0F5132] font-semibold">
                        Link tersedia dan siap digunakan.
                      </span>
                    ) : (
                      <span className="text-red-700 font-semibold">
                        {usernameStatus.reason}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Identity */}
              <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="text-base font-extrabold">Identitas Kreator</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="rc-name" className="block text-xs font-bold">
                      Nama Lengkap / Nama Panggung
                    </label>
                    <input
                      id="rc-name"
                      type="text"
                      value={form.creatorName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, creatorName: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-role" className="block text-xs font-bold">
                      Role / Niche Singkat
                    </label>
                    <input
                      id="rc-role"
                      type="text"
                      value={form.creatorRole}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, creatorRole: e.target.value }))
                      }
                      placeholder="Contoh: Beauty & Lifestyle Creator"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-location" className="block text-xs font-bold">
                      Domisili / Kota
                    </label>
                    <input
                      id="rc-location"
                      type="text"
                      value={form.location}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, location: e.target.value }))
                      }
                      placeholder="Contoh: Makassar, Indonesia"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-year" className="block text-xs font-bold">
                      Tahun Rate Card
                    </label>
                    <input
                      id="rc-year"
                      type="text"
                      value={form.year}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, year: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rc-about" className="block text-xs font-bold">
                    Tentang Kreator (Bio Singkat)
                  </label>
                  <textarea
                    id="rc-about"
                    rows={3}
                    value={form.about}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, about: e.target.value }))
                    }
                    className={textareaClass}
                    placeholder="Ceritakan fokus konten dan gaya penyampaianmu untuk calon brand..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rc-audience" className="block text-xs font-bold">
                    Kekuatan Audiens
                  </label>
                  <textarea
                    id="rc-audience"
                    rows={2}
                    value={form.audienceStrength}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, audienceStrength: e.target.value }))
                    }
                    className={textareaClass}
                    placeholder="Contoh: 75% audiens usia 18-30 tahun di Jakarta & Bandung yang aktif mencari rekomendasi skincare."
                  />
                </div>
              </div>

              {/* Contacts & Socials */}
              <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="text-base font-extrabold">Kontak Booking &amp; Media Sosial</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="rc-wa" className="block text-xs font-bold">
                      Nomor WhatsApp (untuk tombol Pesan)
                    </label>
                    <input
                      id="rc-wa"
                      type="text"
                      value={form.whatsappNumber}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                      }
                      placeholder="Contoh: 6281234567890 atau 0812..."
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-email" className="block text-xs font-bold">
                      Email Kerja Sama
                    </label>
                    <input
                      id="rc-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="bisnis@email.com"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-ig-handle" className="block text-xs font-bold">
                      Username Instagram
                    </label>
                    <input
                      id="rc-ig-handle"
                      type="text"
                      value={form.instagramHandle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, instagramHandle: e.target.value }))
                      }
                      placeholder="@username"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-ig-url" className="block text-xs font-bold">
                      Link Profil Instagram
                    </label>
                    <input
                      id="rc-ig-url"
                      type="url"
                      value={form.instagramUrl}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, instagramUrl: e.target.value }))
                      }
                      placeholder="https://instagram.com/username"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-tt-handle" className="block text-xs font-bold">
                      Username TikTok
                    </label>
                    <input
                      id="rc-tt-handle"
                      type="text"
                      value={form.tiktokHandle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, tiktokHandle: e.target.value }))
                      }
                      placeholder="@username"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rc-tt-url" className="block text-xs font-bold">
                      Link Profil TikTok
                    </label>
                    <input
                      id="rc-tt-url"
                      type="url"
                      value={form.tiktokUrl}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, tiktokUrl: e.target.value }))
                      }
                      placeholder="https://www.tiktok.com/@username"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Profile Photo Uploader */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="text-base font-extrabold">Foto Profil Media Kit</h2>
                <div className="aspect-[4/5] w-full max-w-[260px] mx-auto rounded-xl overflow-hidden bg-[#F2EFE9] border border-[#D4CFC4] flex items-center justify-center">
                  {form.avatarUrl ? (
                    <img
                      src={form.avatarUrl}
                      alt={form.creatorName}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-4xl font-extrabold text-[#4A4A46]">
                      {getInitials(form.creatorName)}
                    </span>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />

                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={uploadingAvatar}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full min-h-[42px] px-4 py-2 bg-[#141413] hover:bg-[#2B2B28] text-white text-xs font-bold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {uploadingAvatar ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <ImagePlus size={15} />
                    )}
                    <span>
                      {uploadingAvatar ? "Mengunggah..." : "Unggah Foto (JPG/PNG/WebP)"}
                    </span>
                  </button>

                  {form.avatarUrl ? (
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, avatarUrl: "" }))}
                      className="w-full min-h-[38px] px-4 py-1.5 bg-white hover:bg-red-50 text-red-700 border border-red-200 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Hapus Foto
                    </button>
                  ) : null}
                </div>

                <p className="text-[11px] text-[#4A4A46] leading-relaxed">
                  Maksimal 3 MB. Foto disimpan langsung di server VPS dan tampil otomatis di halaman publik serta ekspor PDF A4.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 2: THEME & NICHE */}
        {activeTab === "theme" ? (
          <div className="space-y-6">
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold">Pilih Tema Tampilan KOL (10 Gaya)</h2>
                  <p className="text-xs sm:text-sm text-[#4A4A46] mt-1">
                    Tersedia 1 tema default bersih dan 9 tema gaya serta niche KOL. Kamu bisa ganti tema kapan saja tanpa kehilangan data tarif.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "all", label: `Semua (${THEME_LIST.length})` },
                      ...(Object.keys(THEME_MOOD_LABELS) as ThemeMood[]).map((moodKey) => ({
                        id: moodKey,
                        label: THEME_MOOD_LABELS[moodKey],
                      })),
                    ] as { id: "all" | ThemeMood; label: string }[]
                  ).map((filterItem) => (
                    <button
                      key={filterItem.id}
                      type="button"
                      onClick={() => setThemeMoodFilter(filterItem.id)}
                      className={cn(
                        "min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer transition-colors",
                        themeMoodFilter === filterItem.id
                          ? "bg-[#141413] text-white border-[#141413]"
                          : "bg-[#F8F7F4] text-[#4A4A46] border-[#D4CFC4] hover:text-[#141413]"
                      )}
                    >
                      {filterItem.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {THEME_LIST.filter(
                  (item) => themeMoodFilter === "all" || item.mood === themeMoodFilter
                ).map((themeItem) => {
                  const selected = form.theme === themeItem.id;
                  return (
                    <div
                      key={themeItem.id}
                      className={cn(
                        "p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 transition-all",
                        selected
                          ? "border-[#0F5132] bg-[#EAF3EE]/60"
                          : "border-[#D4CFC4] bg-white hover:border-[#141413]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, theme: themeItem.id }))
                        }
                        className="text-left space-y-3 cursor-pointer w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] rounded-xl"
                      >
                        {/* Mini visual DNA preview */}
                        <div
                          className={cn(
                            "h-22 p-3 flex flex-col justify-between border border-black/15",
                            themeItem.previewRadiusClass,
                            themeItem.id === "neobrutalism"
                              ? "border-2 border-black shadow-[3px_3px_0_0_#000]"
                              : themeItem.id === "pop"
                                ? "border-2 border-[#1B1D4E] shadow-[3px_3px_0_0_#1B1D4E]"
                                : themeItem.id === "swiss"
                                  ? "border border-[#111111]"
                                  : ""
                          )}
                          style={{ backgroundColor: themeItem.swatches[0] }}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={cn(
                                "px-2 py-0.5 text-[10px] font-mono font-bold",
                                themeItem.previewRadiusClass === "rounded-none"
                                  ? "rounded-none"
                                  : "rounded"
                              )}
                              style={{
                                backgroundColor: themeItem.swatches[2],
                                color: themeItem.badgeOnSwatchDarkText
                                  ? "#0B0F17"
                                  : "#FFFFFF",
                              }}
                            >
                              RATE CARD
                            </span>
                            <div className="flex gap-1">
                              {themeItem.swatches.map((hex, i) => (
                                <span
                                  key={`${themeItem.id}-sw-${i}`}
                                  className="w-3.5 h-3.5 rounded-full border border-black/20"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className="h-2.5 w-2/3 rounded-full opacity-85"
                              style={{ backgroundColor: themeItem.swatches[1] }}
                            />
                            <span
                              className="font-mono text-[9px] font-bold uppercase opacity-75"
                              style={{ color: themeItem.isDark ? "#F5F1E8" : "#141413" }}
                            >
                              {themeItem.heroLayout === "architectural"
                                ? "GRID"
                                : themeItem.heroLayout === "editorial-split"
                                  ? "SPLIT"
                                  : "STD"}
                            </span>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className={cn("text-sm font-extrabold", themeItem.headingFont)}>
                              {themeItem.name}
                            </h3>
                            {selected ? (
                              <span className="px-2 py-0.5 bg-[#0F5132] text-white text-[10px] font-mono font-bold rounded">
                                AKTIF
                              </span>
                            ) : null}
                          </div>
                          <p className="text-xs font-semibold text-[#0F5132] mt-0.5">
                            {themeItem.nicheLabel}
                          </p>
                          <p className="text-xs text-[#4A4A46] mt-1 leading-relaxed">
                            {themeItem.tagline}
                          </p>
                        </div>
                      </button>

                      <div className="pt-2.5 border-t border-[#E6E2D8] flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#6B675E]">
                          {THEME_MOOD_LABELS[themeItem.mood]}
                        </span>
                        <Link
                          href={`/demo?theme=${themeItem.id}`}
                          target="_blank"
                          className="text-xs font-bold text-[#141413] hover:text-[#0F5132] inline-flex items-center gap-1"
                        >
                          <span>Lihat Demo</span>
                          <ExternalLink size={12} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="text-base font-extrabold">Muat Template Starter Berdasarkan Niche KOL</h2>
                <p className="text-xs sm:text-sm text-[#4A4A46] mt-1">
                  Ingin langsung dapat contoh daftar layanan dan paket bundling sesuai niche? Klik salah satu niche di bawah (hanya mengganti role, layanan satuan, paket bundling, dan rekomendasi tema).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {NICHE_PRESETS.map((preset) => (
                  <div
                    key={preset.id}
                    className="p-4 rounded-xl border border-[#D4CFC4] bg-[#F8F7F4] flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-sm font-bold">{preset.label}</h3>
                      <p className="text-xs text-[#4A4A46] mt-1 leading-relaxed">
                        {preset.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleApplyNichePreset(preset.id)}
                      className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#141413] hover:text-white border border-[#BDB7AA] rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      Terapkan Template Ini
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 3: INSIGHTS & PROOF */}
        {activeTab === "insights" ? (
          <div className="space-y-6">
            {/* Metrics */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold">Angka Insight &amp; Performa</h2>
                  <p className="text-xs text-[#4A4A46]">
                    Tampil sebagai 4 kartu highlight di bagian atas halaman rate card (maksimal 6 item).
                  </p>
                </div>
                {form.metrics.length < 6 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        metrics: [
                          ...prev.metrics,
                          { id: createClientId("m"), value: "10K+", label: "Followers", note: "" },
                        ],
                      }))
                    }
                    className="min-h-[38px] px-3 py-1.5 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Tambah Metrik</span>
                  </button>
                ) : null}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {form.metrics.map((metric, idx) => (
                  <div
                    key={metric.id}
                    className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#4A4A46]">
                        Metrik #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            metrics: prev.metrics.filter((m) => m.id !== metric.id),
                          }))
                        }
                        className="text-red-700 hover:bg-red-50 p-1 rounded cursor-pointer"
                        aria-label="Hapus metrik"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={metric.value}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            metrics: prev.metrics.map((m) =>
                              m.id === metric.id ? { ...m, value: e.target.value } : m
                            ),
                          }))
                        }
                        placeholder="Angka (mis. 15.2K+)"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={metric.label}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            metrics: prev.metrics.map((m) =>
                              m.id === metric.id ? { ...m, label: e.target.value } : m
                            ),
                          }))
                        }
                        placeholder="Label (mis. Followers IG)"
                        className={inputClass}
                      />
                    </div>
                    <input
                      type="text"
                      value={metric.note || ""}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metrics: prev.metrics.map((m) =>
                            m.id === metric.id ? { ...m, note: e.target.value } : m
                          ),
                        }))
                      }
                      placeholder="Catatan singkat opsional (mis. 30 hari terakhir)"
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label htmlFor="rc-views-range" className="block text-xs font-bold">
                    Rentang Views Stabil (Opsional)
                  </label>
                  <input
                    id="rc-views-range"
                    type="text"
                    value={form.stableViewsRange}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, stableViewsRange: e.target.value }))
                    }
                    placeholder="Contoh: 4.000 - 20.000 views"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="rc-threads" className="block text-xs font-bold">
                    Followers Threads (Opsional)
                  </label>
                  <input
                    id="rc-threads"
                    type="text"
                    value={form.threadsFollowers}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, threadsFollowers: e.target.value }))
                    }
                    placeholder="Contoh: 1.200+"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="rc-tiktok-proof" className="block text-xs font-bold">
                    Highlight TikTok FYP (Opsional)
                  </label>
                  <input
                    id="rc-tiktok-proof"
                    type="text"
                    value={form.tiktokProof}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, tiktokProof: e.target.value }))
                    }
                    placeholder="Contoh: 203K & 141K FYP Views"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Past Collaborations */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold">Brand / Kolaborasi Terdahulu</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCollab}
                  onChange={(e) => setNewCollab(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newCollab.trim()) {
                      e.preventDefault();
                      setForm((prev) => ({
                        ...prev,
                        pastCollaborations: [...prev.pastCollaborations, newCollab.trim()],
                      }));
                      setNewCollab("");
                    }
                  }}
                  placeholder="Ketik nama brand lalu tekan Tambah..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCollab.trim()) return;
                    setForm((prev) => ({
                      ...prev,
                      pastCollaborations: [...prev.pastCollaborations, newCollab.trim()],
                    }));
                    setNewCollab("");
                  }}
                  className="shrink-0 min-h-[42px] px-4 bg-[#141413] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Tambah
                </button>
              </div>
              {form.pastCollaborations.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {form.pastCollaborations.map((brand, idx) => (
                    <span
                      key={`${brand}-${idx}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F2EFE9] border border-[#D4CFC4] rounded-lg text-xs font-bold"
                    >
                      <span>{brand}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            pastCollaborations: prev.pastCollaborations.filter(
                              (_, i) => i !== idx
                            ),
                          }))
                        }
                        aria-label={`Hapus ${brand}`}
                        className="text-[#4A4A46] hover:text-red-700 cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#4A4A46]">
                  Belum ada brand ditambahkan. Section ini otomatis disembunyikan jika kosong.
                </p>
              )}
            </div>

            {/* Verified Reels */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold">Bukti Konten / Portofolio Reels &amp; TikTok</h2>
                  <p className="text-xs text-[#4A4A46]">
                    Tambahkan tautan video terbaikmu agar brand bisa langsung melihat performa nyata.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      verifiedReels: [
                        ...prev.verifiedReels,
                        {
                          id: createClientId("reel"),
                          title: "Judul Konten",
                          brand: "Nama Brand",
                          metric: "50K+ Views",
                          url: "https://www.instagram.com/",
                          category: "Review",
                        },
                      ],
                    }))
                  }
                  className="min-h-[38px] px-3 py-1.5 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Konten</span>
                </button>
              </div>

              {form.verifiedReels.length === 0 ? (
                <p className="text-xs text-[#4A4A46]">
                  Belum ada bukti konten ditambahkan.
                </p>
              ) : (
                <div className="space-y-3">
                  {form.verifiedReels.map((reel) => (
                    <div
                      key={reel.id}
                      className="p-4 rounded-xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-3"
                    >
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              verifiedReels: prev.verifiedReels.filter((r) => r.id !== reel.id),
                            }))
                          }
                          className="text-xs font-bold text-red-700 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 size={13} />
                          <span>Hapus</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={reel.title}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              verifiedReels: prev.verifiedReels.map((r) =>
                                r.id === reel.id ? { ...r, title: e.target.value } : r
                              ),
                            }))
                          }
                          placeholder="Judul konten"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={reel.brand}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              verifiedReels: prev.verifiedReels.map((r) =>
                                r.id === reel.id ? { ...r, brand: e.target.value } : r
                              ),
                            }))
                          }
                          placeholder="Nama brand / tempat"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={reel.metric}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              verifiedReels: prev.verifiedReels.map((r) =>
                                r.id === reel.id ? { ...r, metric: e.target.value } : r
                              ),
                            }))
                          }
                          placeholder="Performa (mis. 125K Views / 5K Likes)"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={reel.category}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              verifiedReels: prev.verifiedReels.map((r) =>
                                r.id === reel.id ? { ...r, category: e.target.value } : r
                              ),
                            }))
                          }
                          placeholder="Kategori (mis. Review Lokal)"
                          className={inputClass}
                        />
                      </div>
                      <input
                        type="url"
                        value={reel.url}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            verifiedReels: prev.verifiedReels.map((r) =>
                              r.id === reel.id ? { ...r, url: e.target.value } : r
                            ),
                          }))
                        }
                        placeholder="https://www.instagram.com/reel/..."
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* TAB 4: PRICING, BUNDLES, ADDONS & TERMS */}
        {activeTab === "pricing" ? (
          <div className="space-y-6">
            {/* Single Services */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold">01 / Layanan Satuan</h2>
                  <p className="text-xs text-[#4A4A46]">
                    Isi tarif satuan dalam Rupiah (angka saja, misal 250000).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      singleServices: [
                        ...prev.singleServices,
                        {
                          id: createClientId("srv"),
                          name: "Layanan Baru",
                          detail: "Keterangan singkat deliverable",
                          price: 150000,
                          category: "single",
                          badge: "",
                          features: [],
                          includedAddonIds: [],
                        },
                      ],
                    }))
                  }
                  className="min-h-[38px] px-3 py-1.5 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Layanan</span>
                </button>
              </div>

              <div className="space-y-3">
                {form.singleServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#D4CFC4] grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                  >
                    <input
                      type="text"
                      value={srv.name}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          singleServices: prev.singleServices.map((s) =>
                            s.id === srv.id ? { ...s, name: e.target.value } : s
                          ),
                        }))
                      }
                      placeholder="Nama layanan (mis. IG Reels)"
                      className={cn(inputClass, "md:col-span-3")}
                    />
                    <input
                      type="text"
                      value={srv.detail}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          singleServices: prev.singleServices.map((s) =>
                            s.id === srv.id ? { ...s, detail: e.target.value } : s
                          ),
                        }))
                      }
                      placeholder="Detail deliverable"
                      className={cn(inputClass, "md:col-span-5")}
                    />
                    <div className="md:col-span-3">
                      <input
                        type="number"
                        min={0}
                        step={5000}
                        value={srv.price}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            singleServices: prev.singleServices.map((s) =>
                              s.id === srv.id
                                ? { ...s, price: Number(e.target.value) || 0 }
                                : s
                            ),
                          }))
                        }
                        className={cn(inputClass, "font-mono")}
                      />
                      <span className="text-[11px] font-mono text-[#4A4A46] pl-1">
                        {formatRupiah(srv.price)}
                      </span>
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            singleServices: prev.singleServices.filter((s) => s.id !== srv.id),
                          }))
                        }
                        aria-label={`Hapus ${srv.name}`}
                        className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bundles */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold">02 / Paket Bundling</h2>
                  <p className="text-xs text-[#4A4A46]">
                    Paket hemat gabungan beberapa deliverable. Isi Harga Normal jika ingin menampilkan badge penghematan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      bundles: [
                        ...prev.bundles,
                        {
                          id: createClientId("bnd"),
                          name: "Paket Baru",
                          detail: "1 IG Reels + 3 IG Story",
                          price: 450000,
                          normalPrice: 525000,
                          category: "bundle",
                          badge: "",
                          features: ["1 IG Reels Collab", "3 IG Story + Link"],
                          includedAddonIds: [],
                        },
                      ],
                    }))
                  }
                  className="min-h-[38px] px-3 py-1.5 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Paket</span>
                </button>
              </div>

              <div className="space-y-4">
                {form.bundles.map((bundle) => (
                  <div
                    key={bundle.id}
                    className="p-4 rounded-xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm">{bundle.name || "Paket Bundling"}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            bundles: prev.bundles.filter((b) => b.id !== bundle.id),
                          }))
                        }
                        className="text-xs font-bold text-red-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>Hapus Paket</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold">Nama Paket</label>
                        <input
                          type="text"
                          value={bundle.name}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              bundles: prev.bundles.map((b) =>
                                b.id === bundle.id ? { ...b, name: e.target.value } : b
                              ),
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold">Harga Paket (Rp)</label>
                        <input
                          type="number"
                          min={0}
                          step={5000}
                          value={bundle.price}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              bundles: prev.bundles.map((b) =>
                                b.id === bundle.id
                                  ? { ...b, price: Number(e.target.value) || 0 }
                                  : b
                              ),
                            }))
                          }
                          className={cn(inputClass, "font-mono")}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold">Harga Normal Coret (Opsional)</label>
                        <input
                          type="number"
                          min={0}
                          step={5000}
                          value={bundle.normalPrice ?? ""}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              bundles: prev.bundles.map((b) =>
                                b.id === bundle.id
                                  ? {
                                      ...b,
                                      normalPrice: e.target.value
                                        ? Number(e.target.value)
                                        : undefined,
                                    }
                                  : b
                              ),
                            }))
                          }
                          className={cn(inputClass, "font-mono")}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold">Label Sorotan (Opsional)</label>
                        <input
                          type="text"
                          value={bundle.badge || ""}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              bundles: prev.bundles.map((b) =>
                                b.id === bundle.id ? { ...b, badge: e.target.value } : b
                              ),
                            }))
                          }
                          placeholder="Misal: BEST SELLER"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold">
                          Ringkasan Singkat (tampil di WhatsApp)
                        </label>
                        <input
                          type="text"
                          value={bundle.detail}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              bundles: prev.bundles.map((b) =>
                                b.id === bundle.id ? { ...b, detail: e.target.value } : b
                              ),
                            }))
                          }
                          className={inputClass}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-bold">
                          Daftar Fitur (1 baris per poin)
                        </label>
                        <textarea
                          rows={3}
                          value={(bundle.features ?? []).join("\n")}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              bundles: prev.bundles.map((b) =>
                                b.id === bundle.id
                                  ? {
                                      ...b,
                                      features: e.target.value
                                        .split("\n")
                                        .map((line) => line.trim())
                                        .filter(Boolean),
                                    }
                                  : b
                              ),
                            }))
                          }
                          className={textareaClass}
                        />
                      </div>
                    </div>

                    {form.addons.length > 0 ? (
                      <div className="pt-1">
                        <p className="text-[11px] font-bold text-[#4A4A46] mb-1.5">
                          Add-on yang sudah termasuk gratis di paket ini:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {form.addons.map((addon) => {
                            const checked = (bundle.includedAddonIds ?? []).includes(addon.id);
                            return (
                              <label
                                key={`${bundle.id}-inc-${addon.id}`}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#C6C0B4] rounded-lg text-xs cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) =>
                                    setForm((prev) => ({
                                      ...prev,
                                      bundles: prev.bundles.map((b) => {
                                        if (b.id !== bundle.id) return b;
                                        const current = b.includedAddonIds ?? [];
                                        return {
                                          ...b,
                                          includedAddonIds: e.target.checked
                                            ? [...current, addon.id]
                                            : current.filter((id) => id !== addon.id),
                                        };
                                      }),
                                    }))
                                  }
                                  className="accent-[#0F5132]"
                                />
                                <span>{addon.name}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold">03 / Add-Ons Opsional</h2>
                  <p className="text-xs text-[#4A4A46]">
                    Bisa berupa nominal tetap (Rp) atau persentase (%) dari tarif layanan utama.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      addons: [
                        ...prev.addons,
                        {
                          id: createClientId("add"),
                          name: "Add-on Baru",
                          type: "fixed",
                          amount: 100000,
                          note: "Keterangan add-on",
                        },
                      ],
                    }))
                  }
                  className="min-h-[38px] px-3 py-1.5 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Add-on</span>
                </button>
              </div>

              <div className="space-y-3">
                {form.addons.map((addon) => (
                  <div
                    key={addon.id}
                    className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-2.5"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        value={addon.name}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            addons: prev.addons.map((a) =>
                              a.id === addon.id ? { ...a, name: e.target.value } : a
                            ),
                          }))
                        }
                        placeholder="Nama add-on"
                        className={cn(inputClass, "md:col-span-5")}
                      />
                      <select
                        value={addon.type}
                        onChange={(e) => {
                          const nextType = e.target.value as "fixed" | "percent";
                          setForm((prev) => ({
                            ...prev,
                            addons: prev.addons.map((a) =>
                              a.id === addon.id
                                ? {
                                    ...a,
                                    type: nextType,
                                    amount: nextType === "fixed" ? a.amount ?? 100000 : undefined,
                                    percent: nextType === "percent" ? a.percent ?? 30 : undefined,
                                  }
                                : a
                            ),
                          }));
                        }}
                        className={cn(inputClass, "md:col-span-3")}
                      >
                        <option value="fixed">Nominal Tetap (Rp)</option>
                        <option value="percent">Persentase (%)</option>
                      </select>
                      <input
                        type="number"
                        min={0}
                        value={addon.type === "fixed" ? addon.amount ?? 0 : addon.percent ?? 0}
                        onChange={(e) => {
                          const num = Number(e.target.value) || 0;
                          setForm((prev) => ({
                            ...prev,
                            addons: prev.addons.map((a) =>
                              a.id === addon.id
                                ? a.type === "fixed"
                                  ? { ...a, amount: num }
                                  : { ...a, percent: num }
                                : a
                            ),
                          }));
                        }}
                        className={cn(inputClass, "md:col-span-3 font-mono")}
                      />
                      <div className="md:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              addons: prev.addons.filter((a) => a.id !== addon.id),
                            }))
                          }
                          className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                          aria-label="Hapus add-on"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <input
                      type="text"
                      value={addon.note}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          addons: prev.addons.map((a) =>
                            a.id === addon.id ? { ...a, note: e.target.value } : a
                          ),
                        }))
                      }
                      placeholder="Catatan singkat add-on"
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Terms */}
            <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold">Ketentuan Kerja Sama</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTerm}
                  onChange={(e) => setNewTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newTerm.trim()) {
                      e.preventDefault();
                      setForm((prev) => ({
                        ...prev,
                        terms: [...prev.terms, newTerm.trim()],
                      }));
                      setNewTerm("");
                    }
                  }}
                  placeholder="Tambah poin ketentuan (mis. DP 50% sebelum produksi)..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newTerm.trim()) return;
                    setForm((prev) => ({
                      ...prev,
                      terms: [...prev.terms, newTerm.trim()],
                    }));
                    setNewTerm("");
                  }}
                  className="shrink-0 min-h-[42px] px-4 bg-[#141413] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Tambah
                </button>
              </div>
              <ol className="space-y-2">
                {form.terms.map((term, idx) => (
                  <li
                    key={`ed-term-${idx}`}
                    className="flex items-center gap-2 p-2.5 bg-[#F8F7F4] border border-[#D4CFC4] rounded-xl text-xs sm:text-sm"
                  >
                    <span className="font-mono font-bold text-[#4A4A46] w-5 shrink-0">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={term}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          terms: prev.terms.map((t, i) => (i === idx ? e.target.value : t)),
                        }))
                      }
                      className="flex-1 bg-transparent focus-visible:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          terms: prev.terms.filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1 text-red-700 hover:bg-red-50 rounded cursor-pointer"
                      aria-label="Hapus ketentuan"
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : null}

        {/* TAB 5: MANAGEMENT / RETAINER */}
        {activeTab === "management" ? (
          <div className="bg-white border border-[#D4CFC4] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold">
                  04 / Jasa Tambahan &amp; Retainer Bulanan (Opsional)
                </h2>
                <p className="text-xs text-[#4A4A46] mt-0.5">
                  Aktifkan jika kamu juga menerima jasa Social Media Management, Video Editing, atau retainer UMKM.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#F2EFE9] border border-[#C6C0B4] rounded-xl text-xs font-bold cursor-pointer w-fit">
                <input
                  type="checkbox"
                  checked={form.showManagement}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, showManagement: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#0F5132]"
                />
                <span>Tampilkan di Rate Card</span>
              </label>
            </div>

            {form.showManagement ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold">Judul Section</label>
                    <input
                      type="text"
                      value={form.managementTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, managementTitle: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold">Subjudul Singkat</label>
                    <input
                      type="text"
                      value={form.managementSubtitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, managementSubtitle: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold">Catatan Kaki (Opsional)</label>
                  <input
                    type="text"
                    value={form.managementFootnote}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, managementFootnote: e.target.value }))
                    }
                    className={inputClass}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <h3 className="text-sm font-extrabold">Daftar Paket Retainer</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        managementPackages: [
                          ...prev.managementPackages,
                          {
                            id: createClientId("mgt"),
                            name: "Paket Bulanan",
                            priceRange: "Rp1.500.000 / bulan",
                            badge: "",
                            summary: "Deskripsi singkat paket bulanan.",
                            deliverables: ["8 Video Reels/TikTok", "Content Plan Bulanan"],
                          },
                        ],
                      }))
                    }
                    className="min-h-[38px] px-3 py-1.5 bg-[#141413] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Tambah Paket</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {form.managementPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="p-4 rounded-xl bg-[#F8F7F4] border border-[#D4CFC4] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{pkg.name}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              managementPackages: prev.managementPackages.filter(
                                (p) => p.id !== pkg.id
                              ),
                            }))
                          }
                          className="text-xs font-bold text-red-700 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 size={13} />
                          <span>Hapus</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={pkg.name}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              managementPackages: prev.managementPackages.map((p) =>
                                p.id === pkg.id ? { ...p, name: e.target.value } : p
                              ),
                            }))
                          }
                          placeholder="Nama paket"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={pkg.priceRange}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              managementPackages: prev.managementPackages.map((p) =>
                                p.id === pkg.id ? { ...p, priceRange: e.target.value } : p
                              ),
                            }))
                          }
                          placeholder="Kisaran harga"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={pkg.badge || ""}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              managementPackages: prev.managementPackages.map((p) =>
                                p.id === pkg.id ? { ...p, badge: e.target.value } : p
                              ),
                            }))
                          }
                          placeholder="Badge (opsional)"
                          className={inputClass}
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={pkg.summary}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            managementPackages: prev.managementPackages.map((p) =>
                              p.id === pkg.id ? { ...p, summary: e.target.value } : p
                            ),
                          }))
                        }
                        placeholder="Ringkasan paket"
                        className={textareaClass}
                      />
                      <textarea
                        rows={3}
                        value={pkg.deliverables.join("\n")}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            managementPackages: prev.managementPackages.map((p) =>
                              p.id === pkg.id
                                ? {
                                    ...p,
                                    deliverables: e.target.value
                                      .split("\n")
                                      .map((l) => l.trim())
                                      .filter(Boolean),
                                  }
                                : p
                            ),
                          }))
                        }
                        placeholder="Deliverables (1 baris per poin)"
                        className={textareaClass}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {donateUrl ? (
          <div className="bg-white border border-[#D4CFC4] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EAF3EE] text-[#0F5132] flex items-center justify-center shrink-0">
                <Coffee size={17} aria-hidden="true" />
              </div>
              <p className="text-xs sm:text-sm text-[#4A4A46] leading-relaxed">
                <strong className="text-[#141413]">MyRateCard 100% gratis.</strong>{" "}
                Terbantu untuk kerja sama brand? Dukung biaya server &amp; domain.
              </p>
            </div>
            <a
              href={donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 min-h-[40px] px-4 py-2 bg-[#F8F7F4] hover:bg-[#EAF3EE] text-[#141413] border border-[#C6C0B4] text-xs font-bold rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]"
            >
              <Coffee size={14} aria-hidden="true" />
              <span>Traktir via Trakteer</span>
            </a>
          </div>
        ) : null}
      </div>

      {/* Live Preview Modal */}
      {showPreview ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Preview langsung rate card"
          className="fixed inset-0 z-50 bg-black/60 flex flex-col"
        >
          <div className="bg-[#141413] text-white px-4 py-3 flex items-center justify-between gap-3">
            <span className="text-xs sm:text-sm font-bold">
              Preview Langsung ({host}/{form.username})
            </span>
            <div className="flex items-center gap-2">
              {isDirty ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowPreview(false);
                    handleSave();
                  }}
                  className="px-3 py-1.5 bg-[#A3E635] text-black text-xs font-bold rounded-lg cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1 cursor-pointer"
              >
                <X size={14} />
                <span>Tutup</span>
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto bg-white">
            <RateCardView data={form} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
