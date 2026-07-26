import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export async function PATCH(req: NextRequest) {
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
        { error: "Artist profile not found." },
        { status: 404 }
      );
    }

    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        { error: "Gallery ID is required." },
        { status: 400 }
      );
    }

    const galleryItem = await prisma.gallery.findUnique({
      where: {
        id,
      },
    });

    if (!galleryItem) {
      return NextResponse.json(
        { error: "Gallery item not found." },
        { status: 404 }
      );
    }

    if (galleryItem.artistId !== artist.id) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    await prisma.gallery.updateMany({
      where: {
        artistId: artist.id,
      },
      data: {
        isCover: false,
      },
    });

    const updated = await prisma.gallery.update({
      where: {
        id,
      },
      data: {
        isCover: true,
      },
    });

    return NextResponse.json({
      success: true,
      gallery: updated,
    });
  } catch (error) {
    console.error("Gallery cover error:", error);

    return NextResponse.json(
      {
        error: "Failed to update cover image.",
      },
      {
        status: 500,
      }
    );
  }
}