import { NextRequest, NextResponse } from "next/server";

import { markNotificationAsRead } from "@/lib/services/notification";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { notificationId } = body;

    if (!notificationId) {
      return NextResponse.json(
        { error: "Notification ID is required" },
        { status: 400 }
      );
    }

    await markNotificationAsRead(notificationId);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Unable to mark notification as read" },
      { status: 500 }
    );
  }
}