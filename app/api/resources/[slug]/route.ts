import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/resources/[slug]">,
) {
  const { slug } = await ctx.params;

  const resource = await prisma.resource.findUnique({
    where: { slug },
    include: { bookings: { orderBy: { startsAt: "asc" } } },
  });

  if (!resource) {
    const error = `No resource called ${slug} found.`;
    return Response.json({ error }, { status: 404 });
  }

  return Response.json(resource);
}
