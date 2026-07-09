import { prisma } from "@/lib/prisma";

export async function getCategories() {
  return prisma.category.findMany({
    include: {
      _count: {
        select: {
          artists: true,
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}