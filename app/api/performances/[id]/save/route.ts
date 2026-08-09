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
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await params;

    const existing =
      await prisma.savedPerformance.findUnique({
        where: {
          performanceId_userId: {
            performanceId: id,
            userId: user.id,
          },
        },
      });

    if (existing) {
      await prisma.savedPerformance.delete({
        where: {
          id: existing.id,
        },
      });

      const saveCount =
        await prisma.savedPerformance.count({
          where: {
            performanceId: id,
          },
        });

      return NextResponse.json({
        saved: false,
        saveCount,
      });
    }

    await prisma.savedPerformance.create({
      data: {
        performanceId: id,
        userId: user.id,
      },
    });

    const saveCount =
      await prisma.savedPerformance.count({
        where: {
          performanceId: id,
        },
      });

    return NextResponse.json({
      saved: true,
      saveCount,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update saved performance.",
      },
      {
        status: 500,
      }
    );
  }
}