import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");
  if (
    type !== null &&
    type !== "room" &&
    type !== "equipment" &&
    type !== "sport"
  ) {
    return Response.json({ error: "Unknown type" }, { status: 400 });
  }

  const resources = await prisma.resource.findMany({
    where: type ? { type } : {},
    orderBy: { name: "asc" },
  });

  return Response.json(resources);
}

export async function POST(request: NextRequest) {
  const { slug, name, type, capacity } = await request.json();
  if (
    !slug ||
    !name ||
    !(capacity > 0) ||
    !["room", "equipment", "sport"].includes(type)
  ) {
    return Response.json(
      { error: "Missing or invalid fields" },
      { status: 400 },
    );
  }

  const taken = await prisma.resource.findUnique({ where: { slug } });
  if (taken) {
    return Response.json({ error: `${slug} already exists` }, { status: 409 });
  }

  const resource = await prisma.resource.create({
    data: { slug, name, type, capacity },
  });

  return Response.json(resource, { status: 201 });
}
