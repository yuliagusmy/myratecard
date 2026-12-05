"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  HardDrive,
  Loader2,
  RefreshCw,
  Search,
  Shield,
  Trash2,
  Users,
} from "lucide-react";
import { BrandMark } from "@/components/icons";
import type { AdminDashboardData } from "@/lib/admin";
import { cn, getDisplayHost } from "@/lib/utils";

interface AdminDashboardProps {
  initialData: AdminDashboardData;
  adminEmail: string;
  currentUserId: string;
}

type StatusFilter = "all" | "published" | "draft" | "empty";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "-";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminDashboard({
  initialData,
  adminEmail,
  currentUserId,
}: AdminDashboardProps) {
  const [data, setData] = useState<AdminDashboardData>(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [refreshing, setRefreshing] = useState(false);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const host = getDisplayHost();

  const filteredCreators = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.creators.filter((item) => {
      if (statusFilter === "published" && !item.isPublished) return false;
      if (statusFilter === "draft" && (item.rateCardId === null || item.isPublished)) {
        return false;
      }
      if (statusFilter === "empty" && item.rateCardId !== null) return false;

      if (!q) return true;
      return (
        item.userName.toLowerCase().includes(q) ||
        item.userEmail.toLowerCase().includes(q) ||
        (item.username ?? "").toLowerCase().includes(q) ||
        (item.creatorName ?? "").toLowerCase().includes(q)
      );
    });
  }, [data.creators, searchQuery, statusFilter]);

  const handleRefresh = async () => {
    setRefreshing(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/users", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json.error || "Gagal memuat ulang data admin.",
        });
      } else {
        setData(json.data);
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Koneksi gagal saat memuat ulang data.",
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleTogglePublish = async (userId: string, nextPublished: boolean) => {
    setBusyUserId(userId);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: nextPublished }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json.error || "Gagal mengubah status publikasi.",
        });
        return;
      }

      setData((prev) => {
        const creators = prev.creators.map((c) =>
          c.userId === userId
            ? {
                ...c,
                isPublished: nextPublished,
                rateCardUpdatedAt: new Date().toISOString(),
              }
            : c
        );
        const publishedCount = creators.filter((c) => c.rateCardId && c.isPublished).length;
        const draftCount = creators.filter((c) => c.rateCardId && !c.isPublished).length;
        return {
          ...prev,
          stats: {
            ...prev.stats,
            publishedCount,
            draftCount,
          },
          creators,
        };
      });

      setFeedback({
        type: "success",
        text: nextPublished
          ? "Rate card berhasil dipublikasikan kembali."
          : "Rate card disembunyikan (status Draft).",
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Koneksi gagal saat mengubah status rate card.",
      });
    } finally {
      setBusyUserId(null);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    setBusyUserId(userId);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json.error || "Gagal menghapus akun kreator.",
        });
        return;
      }

      setConfirmDeleteUserId(null);
      await handleRefresh();
      setFeedback({
        type: "success",
        text: "Akun kreator dan rate card terkait berhasil dihapus.",
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Koneksi gagal saat menghapus akun.",
      });
    } finally {
      setBusyUserId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#D4CFC4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="inline-flex items-center gap-2 text-[#0F5132] shrink-0">
              <BrandMark size={24} />
              <span className="font-mono text-sm font-bold text-[#141413]">
                MyRateCard
              </span>
            </Link>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EAF3EE] text-[#0F5132] border border-[#B7D7C5] rounded-lg font-mono text-xs font-bold">
              <Shield size={13} />
              <span>Admin Panel</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden sm:inline-block px-2.5 py-1.5 bg-[#F2EFE9] border border-[#D4CFC4] rounded-xl font-mono text-xs text-[#4A4A46]">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={14} className={cn(refreshing && "animate-spin")} />
              <span>Muat Ulang</span>
            </button>
            <Link
              href="/dashboard"
              className="min-h-[38px] px-3 py-1.5 bg-[#141413] hover:bg-[#2B2B28] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft size={14} />
              <span>Dashboard Saya</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Pantau Pengguna &amp; Rate Card
            </h1>
            <p className="mt-1 text-sm text-[#4A4A46]">
              Daftar semua akun terdaftar beserta status publikasi halaman rate card mereka.
            </p>
          </div>
        </div>

        {feedback ? (
          <div
            role="status"
            className={cn(
              "p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5",
              feedback.type === "success"
                ? "bg-[#EAF3EE] border-[#B7D7C5] text-[#0F5132]"
                : "bg-red-50 border-red-300 text-red-900"
            )}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
            ) : (
              <AlertCircle size={17} className="shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        ) : null}

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white border border-[#D4CFC4] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A4A46]">
              <span>Total Pengguna</span>
              <Users size={16} className="text-[#0F5132]" />
            </div>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-extrabold">
              {data.stats.totalUsers}
            </p>
            <p className="mt-1 text-xs text-[#5E5B54]">
              {data.stats.totalRateCards} punya rate card
            </p>
          </div>

          <div className="bg-white border border-[#D4CFC4] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A4A46]">
              <span>Published</span>
              <Eye size={16} className="text-[#0F5132]" />
            </div>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-extrabold text-[#0F5132]">
              {data.stats.publishedCount}
            </p>
            <p className="mt-1 text-xs text-[#5E5B54]">
              {data.stats.totalViews} views, {data.stats.totalWaClicks} klik WA
            </p>
          </div>

          <div className="bg-white border border-[#D4CFC4] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A4A46]">
              <span>Draft / Hidden</span>
              <EyeOff size={16} className="text-[#7A5901]" />
            </div>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-extrabold">
              {data.stats.draftCount}
            </p>
            <p className="mt-1 text-xs text-[#5E5B54]">Belum dipublikasikan</p>
          </div>

          <div className="bg-white border border-[#D4CFC4] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A4A46]">
              <span>Storage Upload</span>
              <HardDrive size={16} className="text-[#4A4A46]" />
            </div>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-extrabold">
              {formatBytes(data.stats.uploadTotalBytes)}
            </p>
            <p className="mt-1 text-xs text-[#5E5B54]">
              {data.stats.uploadFileCount} file foto tersimpan
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white border border-[#D4CFC4] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B675E]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari username, nama, atau email..."
              className="w-full min-h-[42px] pl-10 pr-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#C6C0B4] rounded-xl text-[#141413] placeholder:text-[#7A756B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "published", label: "Published" },
                { id: "draft", label: "Draft" },
                { id: "empty", label: "Belum Buat" },
              ] as { id: StatusFilter; label: string }[]
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setStatusFilter(pill.id)}
                className={cn(
                  "min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border",
                  statusFilter === pill.id
                    ? "bg-[#141413] text-white border-[#141413]"
                    : "bg-[#F8F7F4] text-[#4A4A46] border-[#D4CFC4] hover:text-[#141413]"
                )}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Creator List */}
        <div className="bg-white border border-[#D4CFC4] rounded-2xl overflow-hidden">
          {filteredCreators.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#5E5B54]">
              Tidak ada pengguna yang cocok dengan filter saat ini.
            </div>
          ) : (
            <div className="divide-y divide-[#E6E2D8]">
              {filteredCreators.map((item) => {
                const isSelf = item.userId === currentUserId;
                const isBusy = busyUserId === item.userId;
                const isConfirmingDelete = confirmDeleteUserId === item.userId;

                return (
                  <div
                    key={item.userId}
                    className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm sm:text-base text-[#141413]">
                          {item.creatorName || item.userName}
                        </span>
                        {isSelf ? (
                          <span className="px-2 py-0.5 bg-[#EAF3EE] text-[#0F5132] border border-[#B7D7C5] rounded-md font-mono text-[10px] font-bold uppercase">
                            Akun Admin
                          </span>
                        ) : null}
                        {item.rateCardId ? (
                          item.isPublished ? (
                            <span className="px-2 py-0.5 bg-[#EAF3EE] text-[#0F5132] rounded-md font-mono text-[10px] font-bold uppercase">
                              Published
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-[#FEF4E6] text-[#5C3A0B] border border-[#E6C79C] rounded-md font-mono text-[10px] font-bold uppercase">
                              Draft
                            </span>
                          )
                        ) : (
                          <span className="px-2 py-0.5 bg-neutral-100 text-neutral-700 rounded-md font-mono text-[10px] font-bold uppercase">
                            Belum Buat Card
                          </span>
                        )}
                        {item.theme ? (
                          <span className="px-2 py-0.5 bg-[#F2EFE9] text-[#4A4A46] rounded-md font-mono text-[10px] font-semibold">
                            tema: {item.theme}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4A4A46]">
                        <span className="font-mono break-all">{item.userEmail}</span>
                        {item.username ? (
                          <span className="font-mono font-semibold text-[#0F5132]">
                            {host}/{item.username}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#6B675E]">
                        <span>Daftar: {formatDateTime(item.userCreatedAt)}</span>
                        {item.rateCardUpdatedAt ? (
                          <span>Update card: {formatDateTime(item.rateCardUpdatedAt)}</span>
                        ) : null}
                        {item.rateCardId ? (
                          <span className="font-mono text-[#0F5132] font-semibold">
                            {item.viewCount} views / {item.waClickCount} klik WA
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {item.username ? (
                        <>
                          <Link
                            href={`/${item.username}`}
                            target="_blank"
                            className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <ExternalLink size={13} />
                            <span>Lihat</span>
                          </Link>
                          <Link
                            href={`/${item.username}/print`}
                            target="_blank"
                            className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] text-[#141413] border border-[#C6C0B4] rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <FileText size={13} />
                            <span>PDF</span>
                          </Link>
                        </>
                      ) : null}

                      {item.rateCardId ? (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            handleTogglePublish(item.userId, !item.isPublished)
                          }
                          className={cn(
                            "min-h-[38px] px-3 py-1.5 border rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60",
                            item.isPublished
                              ? "bg-[#FEF4E6] hover:bg-[#FCE8CC] text-[#5C3A0B] border-[#E6C79C]"
                              : "bg-[#EAF3EE] hover:bg-[#D6EBDF] text-[#0F5132] border-[#B7D7C5]"
                          )}
                        >
                          {isBusy ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : item.isPublished ? (
                            <EyeOff size={13} />
                          ) : (
                            <Eye size={13} />
                          )}
                          <span>{item.isPublished ? "Sembunyikan" : "Publish"}</span>
                        </button>
                      ) : null}

                      {!isSelf ? (
                        isConfirmingDelete ? (
                          <div className="inline-flex items-center gap-1.5 bg-red-50 border border-red-300 rounded-xl px-2 py-1">
                            <span className="text-[11px] font-bold text-red-900">
                              Hapus permanen?
                            </span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleDeleteUser(item.userId)}
                              className="px-2 py-1 bg-red-700 hover:bg-red-800 text-white rounded-lg text-[11px] font-bold cursor-pointer disabled:opacity-60"
                            >
                              {isBusy ? "Menghapus..." : "Ya, Hapus"}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteUserId(null)}
                              className="px-2 py-1 bg-white border border-neutral-300 text-neutral-800 rounded-lg text-[11px] font-bold cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteUserId(item.userId)}
                            className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-red-50 text-red-800 border border-red-200 hover:border-red-300 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                          >
                            <Trash2 size={13} />
                            <span>Hapus</span>
                          </button>
                        )
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
