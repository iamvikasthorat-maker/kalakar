import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

export async function DELETE(req: NextRequest) {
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

    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        {
          error: "Gallery ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const galleryItem = await prisma.gallery.findUnique({
      where: {
        id,
      },
    });

    if (!galleryItem) {
      return NextResponse.json(
        {
          error: "Gallery item not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (galleryItem.artistId !== artist.id) {
      return NextResponse.json(
        {
          error: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    // Delete from Cloudinary first
    try {
    if (galleryItem.publicId) {
    if (galleryItem.mediaType === "VIDEO") {
      await cloudinary.uploader.destroy(galleryItem.publicId, {
        resource_type: "video",
      });
    } else {
      await cloudinary.uploader.destroy(galleryItem.publicId);
    }
    }
        } catch (error) {
            console.error("Cloudinary delete failed:", error);

        // Continue anyway so the database doesn't keep a stale record.
    }

await prisma.gallery.delete({
  where: {
    id,
  },
});

    return NextResponse.json({
      success: true,
      message: "Gallery item deleted successfully.",
    });
  } catch (error) {
    console.error("Gallery delete error:", error);

    return NextResponse.json(
      {
        error: "Failed to delete gallery item.",
      },
      {
        status: 500,
      }
    );
  }
}