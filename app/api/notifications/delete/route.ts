import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { syncCurrentUser } from "@/lib/services/user";
import { deleteNotification } from "@/lib/services/notification";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 401 }
      );
    }

    const { notificationId } = await req.json();

    const notification =
      await prisma.notification.findUnique({
        where: {
          id: notificationId,
        },
      });

    if (
      !notification ||
      notification.userId !== user.id
    ) {
      return NextResponse.json(
        { error: "Notification not found" },
        { status: 404 }
      );
    }

    await deleteNotification(notificationId);

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Unable to delete notification.",
      },
      {
        status: 500,
      }
    );
  }
}