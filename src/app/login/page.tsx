import { headers } from "next/headers";
import { redirect } from "next/navigation";
import LoginCard from "@/components/auth/LoginCard";
import { auth, isGoogleAuthConfigured } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage(props: {
  searchParams: Promise<{ next?: string }>;
}) {
  const searchParams = await props.searchParams;
  const nextPath = searchParams.next || "/dashboard";

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (session?.user) {
      redirect("/dashboard");
    }
  } catch {
    // Allow rendering login screen even if DB is not connected yet
  }

  return (
    <LoginCard
      googleEnabled={isGoogleAuthConfigured}
      nextPath={nextPath}
    />
  );
}
