import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResource } from "@/lib/data";

export async function generateMetadata(
  props: PageProps<"/resources/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const resource = await getResource(slug);

  return { title: resource?.name ?? "Not found" };
}

export default async function ResourcePage(
  props: PageProps<"/resources/[slug]">,
) {
  const { slug } = await props.params;

  const resource = await getResource(slug);
  if (!resource) notFound();

  return (
    <article>
      <h2 className="font-bold">{resource.name}</h2>
      <p>Seats: {resource.capacity}</p>
      <p>Type: {resource.type}</p>
      <p>Location: {resource.building?.name ?? "Not assigned"}</p>
    </article>
  );
}
