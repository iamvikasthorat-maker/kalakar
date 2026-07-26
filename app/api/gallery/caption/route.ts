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
        { error: "Artist not found." },
        { status: 404 }
      );
    }

    const { id, caption } = await req.json();

    if (!id) {
      return NextResponse.json(
        { error: "Gallery ID is required." },
        { status: 400 }
      );
    }

    const item = await prisma.gallery.findUnique({
      where: {
        id,
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Gallery item not found." },
        { status: 404 }
      );
    }

    if (item.artistId !== artist.id) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const updated = await prisma.gallery.update({
      where: {
        id,
      },
      data: {
        caption,
      },
    });

    return NextResponse.json({
      success: true,
      gallery: updated,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Unable to update caption.",
      },
      {
        status: 500,
      }
    );
  }
}