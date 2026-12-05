import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  getPublicRateCardByUsername,
  getRateCardForOwner,
} from "@/lib/rate-card-service";
import RateCardPrintView from "@/components/rate-card/RateCardPrintView";
import { THEME_IDS, type ThemeId } from "@/types/rate-card";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await props.params;
  const data = await getPublicRateCardByUsername(username);
  if (!data) {
    return { title: "Rate Card PDF Tidak Ditemukan" };
  }
  return {
    title: `Cetak PDF - ${data.creatorName} (${data.year})`,
    description: `Versi cetak A4 Media Kit & Rate Card resmi ${data.creatorName}.`,
  };
}

export default async function PublicRateCardPrintPage(props: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ theme?: string }>;
}) {
  const { username } = await props.params;
  const searchParams = await props.searchParams;
  const normalized = username.trim().toLowerCase().replace(/^@+/, "");

  let viewerUserId: string | null = null;
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    viewerUserId = session?.user?.id ?? null;
  } catch {
    viewerUserId = null;
  }

  const data = await getRateCardForOwner(normalized, viewerUserId);
  if (!data) {
    notFound();
  }

  const themeOverride =
    searchParams.theme && THEME_IDS.includes(searchParams.theme as ThemeId)
      ? (searchParams.theme as ThemeId)
      : undefined;

  return <RateCardPrintView data={data} themeOverride={themeOverride} />;
}
