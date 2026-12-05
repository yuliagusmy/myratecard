import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import RateCardEditor from "@/components/dashboard/RateCardEditor";
import { isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";
import {
  getOrCreateRateCardForUser,
  getRateCardStatsForUser,
} from "@/lib/rate-card-service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let session = null;
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    });
  } catch {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white border border-[#D4CFC4] rounded-2xl p-6 space-y-3">
          <h1 className="text-xl font-extrabold">Database Belum Terhubung</h1>
          <p className="text-sm text-[#4A4A46] leading-relaxed">
            Pastikan PostgreSQL sudah berjalan dan <code className="font-mono bg-neutral-100 px-1 rounded">DATABASE_URL</code> sudah diatur di file <code className="font-mono bg-neutral-100 px-1 rounded">.env</code> lalu jalankan <code className="font-mono bg-neutral-100 px-1 rounded">npm run db:push</code>.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-[#141413] text-white text-xs font-bold rounded-xl"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    redirect("/login?next=/dashboard");
  }

  const [rateCard, stats] = await Promise.all([
    getOrCreateRateCardForUser({
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
    }),
    getRateCardStatsForUser(session.user.id),
  ]);

  return (
    <RateCardEditor
      initialData={rateCard}
      initialStats={stats}
      userEmail={session.user.email}
      userName={session.user.name || rateCard.creatorName}
      isAdmin={isAdminEmail(session.user.email)}
    />
  );
}
