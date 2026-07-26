import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const user = await syncCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const gallery = await prisma.gallery.findUnique({
      where: {
        id,
      },
      include: {
        artist: true,
      },
    });

    if (!gallery) {
      return NextResponse.json(
        {
          error: "Gallery item not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (gallery.artist.userId !== user.id) {
      return NextResponse.json(
        {
          error: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    await cloudinary.uploader.destroy(
      gallery.publicId,
      {
        resource_type:
          gallery.mediaType === "VIDEO"
            ? "video"
            : "image",
      }
    );

    await prisma.gallery.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Delete failed.",
      },
      {
        status: 500,
      }
    );
  }
}