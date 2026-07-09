import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // -----------------------------
  // Categories
  // -----------------------------
  const singer = await prisma.category.upsert({
    where: { slug: "singers" },
    update: {},
    create: {
      name: "Singers",
      slug: "singers",
      icon: "🎤",
    },
  });

  const dancer = await prisma.category.upsert({
    where: { slug: "dancers" },
    update: {},
    create: {
      name: "Dancers",
      slug: "dancers",
      icon: "💃",
    },
  });

  const musician = await prisma.category.upsert({
    where: { slug: "musicians" },
    update: {},
    create: {
      name: "Musicians",
      slug: "musicians",
      icon: "🎸",
    },
  });

  const photographer = await prisma.category.upsert({
    where: { slug: "photographers" },
    update: {},
    create: {
      name: "Photographers",
      slug: "photographers",
      icon: "📸",
    },
  });

  // -----------------------------
  // Users
  // -----------------------------
  const users = [
    {
      clerkId: "demo_user_1",
      email: "ananya@example.com",
      name: "Ananya Sharma",
      imageUrl: "/images/artists/artist1.jpg",
      role: UserRole.ARTIST,
    },
    {
      clerkId: "demo_user_2",
      email: "priya@example.com",
      name: "Priya Natraj",
      imageUrl: "/images/artists/artist2.jpg",
      role: UserRole.ARTIST,
    },
    {
      clerkId: "demo_user_3",
      email: "rohit@example.com",
      name: "Rohit Verma",
      imageUrl: "/images/artists/artist3.jpg",
      role: UserRole.ARTIST,
    },
    {
      clerkId: "demo_user_4",
      email: "karan@example.com",
      name: "Karan Malhotra",
      imageUrl: "/images/artists/artist4.jpg",
      role: UserRole.ARTIST,
    },
  ];

  for (const user of users) {
    const createdUser = await prisma.user.upsert({
      where: {
        email: user.email,
      },
      update: {},
      create: user,
    });

    if (user.email === "ananya@example.com") {
      await prisma.artist.upsert({
        where: {
          userId: createdUser.id,
        },
        update: {},
        create: {
          userId: createdUser.id,
          categoryId: singer.id,
          city: "Mumbai",
          state: "Maharashtra",
          price: 15000,
          experience: 8,
          rating: 4.9,
          totalReviews: 124,
          verified: true,
          featured: true,
        },
      });
    }

    if (user.email === "priya@example.com") {
      await prisma.artist.upsert({
        where: {
          userId: createdUser.id,
        },
        update: {},
        create: {
          userId: createdUser.id,
          categoryId: dancer.id,
          city: "Bengaluru",
          state: "Karnataka",
          price: 12000,
          experience: 6,
          rating: 4.8,
          totalReviews: 98,
          verified: true,
          featured: true,
        },
      });
    }

    if (user.email === "rohit@example.com") {
      await prisma.artist.upsert({
        where: {
          userId: createdUser.id,
        },
        update: {},
        create: {
          userId: createdUser.id,
          categoryId: musician.id,
          city: "Delhi",
          state: "Delhi",
          price: 10000,
          experience: 7,
          rating: 4.7,
          totalReviews: 86,
          verified: true,
          featured: true,
        },
      });
    }

    if (user.email === "karan@example.com") {
      await prisma.artist.upsert({
        where: {
          userId: createdUser.id,
        },
        update: {},
        create: {
          userId: createdUser.id,
          categoryId: photographer.id,
          city: "Pune",
          state: "Maharashtra",
          price: 18000,
          experience: 10,
          rating: 5.0,
          totalReviews: 201,
          verified: true,
          featured: true,
        },
      });
    }
  }

  console.log("✅ Database Seeded Successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });