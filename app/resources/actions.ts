"use server";
import { prisma } from "@/lib/prisma";

export async function createResource(formData: FormData) {
  await prisma.resource.create({
    data: {
      slug: String(formData.get("slug")),
      name: String(formData.get("name")),
      type: "room",
      capacity: Number(formData.get("capacity")),
    },
  });
}
