import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";

import AdminLayout from "@/components/admin/AdminLayout";
import AdminUserStats from "@/components/admin/AdminUserStats";
import UsersTable from "@/components/admin/UsersTable";

import {
  getAllUsers,
  getAdminUserStats,
} from "@/lib/services/admin-user";

export default async function AdminUsersPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const admin = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!admin || admin.role !== "ADMIN") {
    redirect("/");
  }

  const [users, stats] = await Promise.all([
    getAllUsers(),
    getAdminUserStats(),
  ]);

  return (
    <AdminLayout
      title="User Management"
      subtitle="Manage customers, artists and administrators."
    >
      <div className="space-y-8">

        <AdminUserStats stats={stats} />

        <UsersTable users={users} />

      </div>
    </AdminLayout>
  );
}