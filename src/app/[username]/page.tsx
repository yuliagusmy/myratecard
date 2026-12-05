import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { isAdminEmail } from "@/lib/admin";
import {
  getPublicRateCardByUsername,
  getRateCardForOwner,
} from "@/lib/rate-card-service";
import RateCardView from "@/components/rate-card/RateCardView";
import { THEME_IDS, type ThemeId } from "@/types/rate-card";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await props.params;
  const data = await getPublicRateCardByUsername(username);

  if (!data) {
    return {
      title: "Halaman Tidak Ditemukan",
    };
  }

  const metricHighlight = data.metrics
    .slice(0, 2)
    .map((m) => `${m.value} ${m.label}`)
    .join(" | ");

  return {
    title: `${data.creatorName} (${data.instagramHandle || `@${data.username}`}) - Rate Card ${data.year}`,
    description:
      data.about ||
      `Media Kit & Rate Card resmi ${data.creatorName}. ${metricHighlight}`,
    openGraph: {
      title: `${data.creatorName} - Media Kit & Rate Card ${data.year}`,
      description:
        data.about ||
        `Lihat daftar layanan, paket bundling, dan kalkulator estimasi ${data.creatorName}.`,
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.creatorName} - Media Kit & Rate Card ${data.year}`,
      description:
        data.about ||
        `Lihat daftar layanan, paket bundling, dan kalkulator estimasi ${data.creatorName}.`,
    },
  };
}

export default async function PublicRateCardPage(props: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ theme?: string }>;
}) {
  const { username } = await props.params;
  const searchParams = await props.searchParams;
  const normalized = username.trim().toLowerCase().replace(/^@+/, "");

  let viewerUserId: string | null = null;
  let allowDraft = false;
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    viewerUserId = session?.user?.id ?? null;
    allowDraft = isAdminEmail(session?.user?.email);
  } catch {
    viewerUserId = null;
    allowDraft = false;
  }

  const data = await getRateCardForOwner(normalized, viewerUserId, allowDraft);
  if (!data) {
    notFound();
  }

  const themeOverride =
    normalized === "demo" &&
    searchParams.theme &&
    THEME_IDS.includes(searchParams.theme as ThemeId)
      ? (searchParams.theme as ThemeId)
      : undefined;

  return (
    <RateCardView
      data={data}
      isDemo={normalized === "demo"}
      initialThemeOverride={themeOverride}
    />
  );
}
