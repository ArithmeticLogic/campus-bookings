import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { ResourceType } from "@/app/generated/prisma/client";

// All page queries live here: pages render, this file reads​
export async function getResources(type?: ResourceType) {
  return prisma.resource.findMany({
    where: type ? { type } : {},
    orderBy: { name: "asc" },
    include: {
      // Because building exists within resources
      building: true,
    },
  });
}
