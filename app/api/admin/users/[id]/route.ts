import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

const VALID_ROLES = ["CUSTOMER", "ARTIST", "ADMIN"] as const;

export async function PATCH(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const admin = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });

    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const { id } = await params;

    const targetUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!targetUser) {
      return NextResponse.json(
        {
          message: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    const body = await request.json();

    const role =
      typeof body.role === "string"
        ? body.role
        : targetUser.role;

    const isBlocked =
      typeof body.isBlocked === "boolean"
        ? body.isBlocked
        : targetUser.isBlocked;

    if (
      !VALID_ROLES.includes(
        role as (typeof VALID_ROLES)[number]
      )
    ) {
      return NextResponse.json(
        {
          message: "Invalid role.",
        },
        {
          status: 400,
        }
      );
    }

    // Prevent admins from modifying themselves
    if (targetUser.id === admin.id) {
      if (role !== targetUser.role) {
        return NextResponse.json(
          {
            message:
              "You cannot change your own role.",
          },
          {
            status: 400,
          }
        );
      }

      if (isBlocked !== targetUser.isBlocked) {
        return NextResponse.json(
          {
            message:
              "You cannot block your own account.",
          },
          {
            status: 400,
          }
        );
      }
    }

    const updatedUser = await prisma.user.update({
      where: {
        id,
      },

      data: {
        role,

        isBlocked,

        blockedAt: isBlocked
          ? targetUser.blockedAt ?? new Date()
          : null,

        blockedReason: isBlocked
          ? body.blockedReason ??
            targetUser.blockedReason ??
            "Blocked by admin"
          : null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "User updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update user.",
      },
      {
        status: 500,
      }
    );
  }
}