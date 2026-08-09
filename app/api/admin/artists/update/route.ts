import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const admin = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });

    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      );
    }

    const {
      artistId,
      verified,
      featured,
    } = await req.json();

    const artist = await prisma.artist.update({
      where: {
        id: artistId,
      },
      data: {
        verified,
        featured,
      },
    });

    return NextResponse.json({
      success: true,
      artist,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to update artist.",
      },
      {
        status: 500,
      }
    );
  }
}