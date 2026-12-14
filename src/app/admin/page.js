import AdminDashboard from "@/components/admin/admin-dashboard";
import { isAdminSession } from "@/lib/admin-auth";
import { listServiceStatus } from "@/lib/service-status";
import { cookies } from "next/headers";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const jar = await cookies();
  const authed = await isAdminSession(jar.get("admin_session")?.value);
  const services = authed ? await listServiceStatus() : [];

  return (
    <main className="px-6 pb-16 sm:px-10">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950">Dashboard</h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-500">
          Service health, testimonial links, and profile photos.
        </p>
        <AdminDashboard authed={authed} services={services} />
      </div>
    </main>
  );
}
