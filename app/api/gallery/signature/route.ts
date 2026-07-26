import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

import { syncCurrentUser } from "@/lib/services/user";
import { prisma } from "@/lib/prisma";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
  secure: true,
});

export async function POST(_request: NextRequest) {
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
      select: {
        id: true,
      },
    });

    if (!artist) {
      return NextResponse.json(
        { error: "Artist profile not found." },
        { status: 404 }
      );
    }

    const timestamp = Math.round(Date.now() / 1000);

    const folder = `kalakar/artists/${artist.id}`;

    const signature = cloudinary.utils.api_sign_request(
      {
        timestamp,
        folder,
      },
      process.env.CLOUDINARY_API_SECRET!
    );
        return NextResponse.json({
      timestamp,
      signature,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      folder,
      artistId: artist.id,
    });
  } catch (error) {
    console.error("Gallery signature error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate upload signature.",
      },
      {
        status: 500,
      }
    );
  }
}