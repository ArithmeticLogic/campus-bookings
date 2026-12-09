import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {
  // Delete existing data
  await prisma.booking.deleteMany(); // Children first
  await prisma.user.deleteMany();
  await prisma.resource.deleteMany(); // Children first
  await prisma.building.deleteMany();

  // Buildings
  const b1 = await prisma.building.create({
    data: {
      slug: "b1",
      name: "Building 1",
    },
  });

  const b2 = await prisma.building.create({
    data: {
      slug: "b2",
      name: "Building 2",
    },
  });

  // Resources
  const g12 = await prisma.resource.create({
    data: {
      slug: "g12",
      name: "Study Room G12",
      type: "room",
      capacity: 6,
      buildingId: b1.id,
    },
  });

  const lab2 = await prisma.resource.create({
    data: {
      slug: "lab2",
      name: "Mac Lab 2",
      type: "room",
      capacity: 24,
      buildingId: b1.id,
    },
  });

  const cam1 = await prisma.resource.create({
    data: {
      slug: "cam1",
      name: "Camera Kit",
      type: "equipment",
      capacity: 1,
      buildingId: b1.id,
    },
  });

  const court = await prisma.resource.create({
    data: {
      slug: "court",
      name: "Sports Hall",
      type: "sport",
      capacity: 30,
      buildingId: b1.id,
    },
  });

  // Users
  const userAmy = await prisma.user.create({
    data: {
      email: "amy@example.ac.uk",
      name: "Amy Student",
      role: "student",
    },
  });

  // Admin users
  const userTylor = await prisma.user.create({
    data: {
      email: "tylor@example.ac.uk",
      name: "Tylor Admin",
      role: "admin",
    },
  });

  // Bookings
  await prisma.booking.create({
    data: {
      userId: userAmy.id,
      resourceId: g12.id,
      startsAt: new Date("2026-10-06T10:00:00Z"),
      endsAt: new Date("2026-10-06T11:00:00Z"),
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
