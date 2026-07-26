import { prisma } from "@/lib/prisma";

const MONTH_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  month: "short",
});

function getLastSixMonths() {
  const months: { key: string; label: string }[] = [];

  const today = new Date();

  for (let i = 5; i >= 0; i--) {
    const date = new Date(today);

    date.setMonth(today.getMonth() - i);

    const year = date.getFullYear();
    const month = date.getMonth();

    months.push({
      key: `${year}-${month}`,
      label: MONTH_FORMATTER.format(date),
    });
  }

  return months;
}

export async function getDashboardStats(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
    include: {
      bookings: true,
      reviews: true,
    },
  });

  if (!artist) {
    return {
      totalBookings: 0,
      pendingBookings: 0,
      completedBookings: 0,
      totalReviews: 0,
      averageRating: 0,
      profileCompletion: 0,
    };
  }

  const totalBookings = artist.bookings.length;

  const pendingBookings = artist.bookings.filter(
    (booking) => booking.status === "PENDING"
  ).length;

  const completedBookings = artist.bookings.filter(
    (booking) => booking.status === "COMPLETED"
  ).length;

  const totalReviews = artist.reviews.length;

  const averageRating =
    totalReviews > 0
      ? artist.reviews.reduce(
          (sum, review) => sum + review.rating,
          0
        ) / totalReviews
      : 0;

  let completedFields = 0;
  const totalFields = 8;

  if (artist.stageName) completedFields++;
  if (artist.bio) completedFields++;
  if (artist.city) completedFields++;
  if (artist.state) completedFields++;
  if (artist.profileImage) completedFields++;
  if (artist.coverImage) completedFields++;
  if (artist.languages) completedFields++;
  if (artist.experience > 0) completedFields++;

  return {
    totalBookings,
    pendingBookings,
    completedBookings,
    totalReviews,
    averageRating: Number(averageRating.toFixed(1)),
    profileCompletion: Math.round(
      (completedFields / totalFields) * 100
    ),
  };
}
export async function getMonthlyBookingAnalytics(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  const months = getLastSixMonths();

  if (!artist) {
    return months.map((month) => ({
      month: month.label,
      bookings: 0,
    }));
  }

  const bookings = await prisma.booking.findMany({
    where: {
      artistId: artist.id,
    },
    select: {
      eventDate: true,
    },
  });

  const bookingMap = new Map<string, number>();

  // Initialize all last 6 months with 0 bookings
  months.forEach((month) => {
    bookingMap.set(month.key, 0);
  });

  // Count bookings by month
  bookings.forEach((booking) => {
    const date = new Date(booking.eventDate);

    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (bookingMap.has(key)) {
      bookingMap.set(
        key,
        (bookingMap.get(key) ?? 0) + 1
      );
    }
  });

  // Return chart data in chronological order
  return months.map((month) => ({
    month: month.label,
    bookings: bookingMap.get(month.key) ?? 0,
  }));
}
export async function getMonthlyEarningsAnalytics(userId: string) {
  const artist = await prisma.artist.findUnique({
    where: {
      userId,
    },
  });

  const months = getLastSixMonths();

  if (!artist) {
    return months.map((month) => ({
      month: month.label,
      earnings: 0,
    }));
  }

  const payments = await prisma.booking.findMany({
    where: {
      artistId: artist.id,
      paymentStatus: "PAID",
      paymentAmount: {
        not: null,
      },
      paidAt: {
        not: null,
      },
    },
    select: {
      paymentAmount: true,
      paidAt: true,
    },
  });

  const earningsMap = new Map<string, number>();

  // Initialize all last 6 months with ₹0
  months.forEach((month) => {
    earningsMap.set(month.key, 0);
  });

  // Sum earnings by payment month
  payments.forEach((payment) => {
    if (!payment.paidAt || payment.paymentAmount == null) return;

    const date = new Date(payment.paidAt);

    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (earningsMap.has(key)) {
      earningsMap.set(
        key,
        (earningsMap.get(key) ?? 0) + payment.paymentAmount
      );
    }
  });

  // Return chart data in chronological order
  return months.map((month) => ({
    month: month.label,
    earnings: Number((earningsMap.get(month.key) ?? 0).toFixed(2)),
  }));
}