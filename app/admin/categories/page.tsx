import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";

import AdminLayout from "@/components/admin/AdminLayout";
import CategoriesPage from "@/components/admin/CategoriesPage";

import { getAllCategories } from "@/lib/services/admin-category";

export default async function AdminCategoriesPage() {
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

  const categories = await getAllCategories();

  return (
    <AdminLayout>
      <CategoriesPage
        categories={categories}
      />
    </AdminLayout>
  );
}