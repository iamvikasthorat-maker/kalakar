import { NextResponse } from "next/server";
import { getCurrentDbUser } from "@/lib/auth";
import { artistProfileSchema } from "@/lib/validations/artist";
import {
  getArtistByUserId,
  saveArtistProfile,
} from "@/lib/services/artist";

export async function GET() {
  try {
    const user = await getCurrentDbUser();

    const artist = await getArtistByUserId(user.id);

    return NextResponse.json(artist);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
   const user = await getCurrentDbUser();
    

    const body = await req.json();

    const data = artistProfileSchema.parse(body);

    const artist = await saveArtistProfile(user.id, data);

    return NextResponse.json({
      success: true,
      artist,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to save profile",
      },
      {
        status: 500,
      }
    );
  }
}