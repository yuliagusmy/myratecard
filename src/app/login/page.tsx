import { headers } from "next/headers";
import { redirect } from "next/navigation";
import LoginCard from "@/components/auth/LoginCard";
import { auth, isEmailAuthEnabled, isGoogleAuthConfigured } from "@/lib/auth";
import { sanitizeNextPath } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function LoginPage(props: {
  searchParams: Promise<{ next?: string }>;
}) {
  const searchParams = await props.searchParams;
  const nextPath = sanitizeNextPath(searchParams.next);

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (session?.user) {
      redirect(nextPath);
    }
  } catch {
    // Allow rendering login screen even if DB is not connected yet
  }

  return (
    <LoginCard
      googleEnabled={isGoogleAuthConfigured}
      emailEnabled={isEmailAuthEnabled}
      nextPath={nextPath}
    />
  );
}
