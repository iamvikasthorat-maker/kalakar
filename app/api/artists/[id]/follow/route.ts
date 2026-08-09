import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const currentUser = await syncCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const existing = await prisma.artistFollow.findUnique({
      where: {
        artistId_userId: {
          artistId: id,
          userId: currentUser.id,
        },
      },
    });

    let following = false;

    if (existing) {
      await prisma.artistFollow.delete({
        where: {
          id: existing.id,
        },
      });
    } else {
      await prisma.artistFollow.create({
        data: {
          artistId: id,
          userId: currentUser.id,
        },
      });

      following = true;
    }

    const followerCount = await prisma.artistFollow.count({
      where: {
        artistId: id,
      },
    });

    return NextResponse.json({
      following,
      followerCount,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update follow status.",
      },
      {
        status: 500,
      }
    );
  }
}