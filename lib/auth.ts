import { auth, currentUser } from "@clerk/nextjs/server";
import { UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function getCurrentDbUser() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  let dbUser = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (dbUser) {
    return dbUser;
  }

  const clerkUser = await currentUser();

  if (!clerkUser) {
    throw new Error("Clerk user not found");
  }

  dbUser = await prisma.user.create({
    data: {
      clerkId: clerkUser.id,
      email: clerkUser.emailAddresses[0].emailAddress,
      name: clerkUser.fullName,
      imageUrl: clerkUser.imageUrl,
      role: UserRole.ARTIST,
    },
  });

  return dbUser;
}