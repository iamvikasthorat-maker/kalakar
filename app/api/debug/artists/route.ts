import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [users, artists, categories, bookings] = await Promise.all([
    prisma.user.count(),
    prisma.artist.count(),
    prisma.category.count(),
    prisma.booking.count(),
  ]);

  return NextResponse.json({
    users,
    artists,
    categories,
    bookings,
  });
}