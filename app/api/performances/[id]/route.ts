import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/services/user";

interface RouteProps {
  params: Promise<{
    id: string;
  }>;
}

async function getAuthorizedPerformance(
  id: string,
  userId: string
) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  if (!artist) {
    return {
      error: NextResponse.json(
        { error: "Artist not found." },
        { status: 404 }
      ),
    };
  }

  const performance =
    await prisma.performance.findUnique({
      where: {
        id,
      },
    });

  if (!performance) {
    return {
      error: NextResponse.json(
        { error: "Performance not found." },
        { status: 404 }
      ),
    };
  }

  if (performance.artistId !== artist.id) {
    return {
      error: NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      ),
    };
  }

  return {
    artist,
    performance,
  };
}

/* -------------------------------------------------------------------------- */
/*                                  PATCH                                     */
/* -------------------------------------------------------------------------- */

export async function PATCH(
  req: NextRequest,
  { params }: RouteProps
) {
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

    const { id } = await params;

    const auth =
      await getAuthorizedPerformance(
        id,
        user.id
      );

    if (auth.error) {
      return auth.error;
    }

    const body = await req.json();

    const {
      title,
      description,
      category,
    } = body;

    const updated =
      await prisma.performance.update({
        where: {
          id,
        },
        data: {
          title,
          description,
          category,
        },
      });

    return NextResponse.json({
      success: true,
      performance: updated,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update performance.",
      },
      {
        status: 500,
      }
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                 DELETE                                     */
/* -------------------------------------------------------------------------- */

export async function DELETE(
  req: NextRequest,
  { params }: RouteProps
) {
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

    const { id } = await params;

    const auth =
      await getAuthorizedPerformance(
        id,
        user.id
      );

    if (auth.error) {
      return auth.error;
    }

    await prisma.performance.delete({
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
        error: "Failed to delete performance.",
      },
      {
        status: 500,
      }
    );
  }
}