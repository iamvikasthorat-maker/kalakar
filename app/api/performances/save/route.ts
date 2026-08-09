import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export async function POST(req: NextRequest) {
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

    const body = await req.json();

    const {
      title,
      description,
      category,

      publicId,
      videoUrl,
      thumbnailUrl,

      duration,
      fileSize,
      format,
      folder,
    } = body;

    if (
      !title ||
      !category ||
      !publicId ||
      !videoUrl
    ) {
      return NextResponse.json(
        {
          error: "Missing required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const existing =
      await prisma.performance.findUnique({
        where: {
          publicId,
        },
      });

    if (existing) {
      return NextResponse.json(
        {
          success: true,
          performance: existing,
        },
        {
          status: 200,
        }
      );
    }

    const performance =
      await prisma.performance.create({
        data: {
          artistId: artist.id,

          title,
          description: description || null,
          category,

          publicId,

          videoUrl,
          thumbnailUrl: thumbnailUrl || null,

          duration: duration ?? null,

          fileSize: fileSize ?? null,
          format: format || null,
          folder: folder || null,
        },
      });

    return NextResponse.json(
      {
        success: true,
        performance,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "Performance save error:",
      error
    );

    return NextResponse.json(
  {
    error:
      error instanceof Error
        ? error.message
        : "Failed to save performance.",
  },
  {
    status: 500,
  }
);
  }
}