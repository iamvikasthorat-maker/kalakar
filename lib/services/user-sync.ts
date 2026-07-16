import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function syncCurrentUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      clerkId: clerkUser.id,
    },
  });

  if (existingUser) {
    return existingUser;
  }

  const email =
    clerkUser.emailAddresses.find(
      (email) => email.id === clerkUser.primaryEmailAddressId
    )?.emailAddress ?? clerkUser.emailAddresses[0]?.emailAddress;

  if (!email) {
    throw new Error("User does not have an email address.");
  }

  const newUser = await prisma.user.create({
    data: {
      clerkId: clerkUser.id,
      email,
      name:
        clerkUser.firstName && clerkUser.lastName
          ? `${clerkUser.firstName} ${clerkUser.lastName}`
          : clerkUser.firstName ??
            clerkUser.username ??
            email.split("@")[0],
      imageUrl: clerkUser.imageUrl,
      role: "CUSTOMER",
    },
  });

  return newUser;
}