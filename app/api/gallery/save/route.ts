import { NextRequest, NextResponse } from "next/server";
import { MediaType } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export async function POST(req: NextRequest) {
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
      publicId,
      mediaUrl,
      thumbnailUrl,
      mediaType,
      caption,
      folder,
      width,
      height,
      duration,
      fileSize,
      format,
    } = body;

    if (!publicId || !mediaUrl) {
      return NextResponse.json(
        {
          error: "Missing required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const existing = await prisma.gallery.findUnique({
      where: {
        publicId,
      },
    });

    if (existing) {
      return NextResponse.json(
  {
    success: true,
    gallery: existing,
  },
  {
    status: 200,
  }
);
    }
        const galleryItem = await prisma.gallery.create({
      data: {
        artistId: artist.id,
        uploadedBy: user.id,

        publicId,
        mediaUrl,
        thumbnailUrl: thumbnailUrl || null,

        mediaType:
          mediaType === "VIDEO"
            ? MediaType.VIDEO
            : MediaType.IMAGE,

        caption: caption || null,

        folder: folder || null,

        width: width ?? null,
        height: height ?? null,

        duration: duration ?? null,

        fileSize: fileSize ?? null,

        format: format || null,

        isCover: false,
      },
    });

    return NextResponse.json(
      {
        success: true,
        gallery: galleryItem,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Gallery save error:", error);

    return NextResponse.json(
      {
        error: "Failed to save gallery item.",
      },
      {
        status: 500,
      }
    );
  }
}