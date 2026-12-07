import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  getCategories,
  getDashboardStats,
  getDoorstepLocations,
  getFaqs,
  getServices,
  getSiteSettings,
  listBookings,
  listEnquiries,
} from "@/lib/db";
import { getAdminSession } from "@/lib/security";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session || session.role !== "admin") {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardClient
      adminName={session.fullName}
      adminEmail={session.email}
      initialStats={getDashboardStats()}
      initialBookings={listBookings()}
      initialEnquiries={listEnquiries()}
      initialServices={getServices(true)}
      initialCategories={getCategories(true)}
      initialLocations={getDoorstepLocations()}
      initialFaqs={getFaqs(true)}
      initialSettings={getSiteSettings()}
    />
  );
}
