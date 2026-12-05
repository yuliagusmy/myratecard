import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { getAdminDashboardData, isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  let session = null;
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    });
  } catch {
    redirect("/login?next=/admin");
  }

  if (!session?.user) {
    redirect("/login?next=/admin");
  }

  if (!isAdminEmail(session.user.email)) {
    notFound();
  }

  const data = await getAdminDashboardData();

  return (
    <AdminDashboard
      initialData={data}
      adminEmail={session.user.email}
      currentUserId={session.user.id}
    />
  );
}
