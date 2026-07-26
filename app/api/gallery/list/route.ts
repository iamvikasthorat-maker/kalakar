import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export async function GET() {
  try {
    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const artist = await prisma.artist.findUnique({
      where: {
        userId: user.id,
      },
    });

    if (!artist) {
      return NextResponse.json(
        {
          error: "Artist profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    const gallery = await prisma.gallery.findMany({
      where: {
        artistId: artist.id,
      },
      orderBy: [
        {
          isCover: "desc",
        },
        {
          displayOrder: "asc",
        },
        {
          createdAt: "desc",
        },
      ],
    });

    return NextResponse.json({
      success: true,
      gallery,
    });
  } catch (error) {
    console.error("Gallery list error:", error);

    return NextResponse.json(
      {
        error: "Failed to load gallery.",
      },
      {
        status: 500,
      }
    );
  }
}