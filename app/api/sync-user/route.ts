import { NextResponse } from "next/server";

import { syncCurrentUser } from "@/lib/services/user-sync";

export async function GET() {
  try {
    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User synchronized successfully.",
      user,
    });
  } catch (error) {
    console.error("Sync User Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to synchronize user.",
      },
      {
        status: 500,
      }
    );
  }
}