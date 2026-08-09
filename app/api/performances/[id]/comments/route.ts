import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

/* -------------------------------------------------------------------------- */
/* GET COMMENTS */
/* -------------------------------------------------------------------------- */

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const comments =
      await prisma.performanceComment.findMany({
        where: {
          performanceId: id,
        },

        include: {
          user: true,
        },

        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(comments);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to load comments.",
      },
      {
        status: 500,
      }
    );
  }
}

/* -------------------------------------------------------------------------- */
/* ADD COMMENT */
/* -------------------------------------------------------------------------- */

export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const currentUser =
      await syncCurrentUser();

    if (!currentUser) {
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

    const body =
      await request.json();

    const comment =
      await prisma.performanceComment.create({
        data: {
          performanceId: id,
          userId: currentUser.id,
          comment: body.comment,
        },

        include: {
          user: true,
        },
      });

    return NextResponse.json(comment);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to add comment.",
      },
      {
        status: 500,
      }
    );
  }
}