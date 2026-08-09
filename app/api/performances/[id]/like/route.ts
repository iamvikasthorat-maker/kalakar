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
    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const existing = await prisma.performanceLike.findUnique({
      where: {
        performanceId_userId: {
          performanceId: id,
          userId: user.id,
        },
      },
    });

    let liked = false;

    if (existing) {
      await prisma.performanceLike.delete({
        where: {
          id: existing.id,
        },
      });
    } else {
      await prisma.performanceLike.create({
        data: {
          performanceId: id,
          userId: user.id,
        },
      });

      liked = true;
    }

    const likeCount = await prisma.performanceLike.count({
      where: {
        performanceId: id,
      },
    });

    return NextResponse.json({
      liked,
      likeCount,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update like.",
      },
      {
        status: 500,
      }
    );
  }
}