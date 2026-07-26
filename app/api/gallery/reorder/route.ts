import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requireArtist } from "@/lib/services/artist";

export async function PATCH(req: NextRequest) {
  try {
    const { artist } = await requireArtist();

    const { items } = await req.json();

    if (!Array.isArray(items)) {
      return NextResponse.json(
        { error: "Invalid payload." },
        { status: 400 }
      );
    }

    for (const item of items) {
      await prisma.gallery.update({
        where: {
          id: item.id,
        },
        data: {
          displayOrder: item.displayOrder,
        },
      });
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to reorder gallery." },
      { status: 500 }
    );
  }
}