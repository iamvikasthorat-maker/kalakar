import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function PATCH(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const admin = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });

    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json(
        {
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const body = await request.json();

    if (typeof body.verified !== "boolean") {
      return NextResponse.json(
        {
          message: "Invalid request.",
        },
        {
          status: 400,
        }
      );
    }

    const artist = await prisma.artist.findUnique({
      where: {
        id,
      },
    });

    if (!artist) {
      return NextResponse.json(
        {
          message: "Artist not found.",
        },
        {
          status: 404,
        }
      );
    }

    const updatedArtist = await prisma.artist.update({
      where: {
        id,
      },
      data: {
        verified: body.verified,
      },
    });

    return NextResponse.json({
      message: body.verified
        ? "Artist verified successfully."
        : "Artist verification removed.",
      artist: updatedArtist,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to update verification status.",
      },
      {
        status: 500,
      }
    );
  }
}