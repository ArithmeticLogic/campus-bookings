import ResourceCard from "@/app/resources/resource-card";
import { getResources } from "@/lib/data";
import { notFound } from "next/navigation";
import TypeFilter from "./type-filter";
import { createResource } from "./actions";

export const metadata = {
  title: "Resources",
};

export default async function ResourcesPage(props: PageProps<"/resources">) {
  const { type } = await props.searchParams;
  // Unknown types never reach the database: 404​
  if (
    type !== undefined &&
    type !== "room" &&
    type !== "equipment" &&
    type !== "sport"
  ) {
    notFound();
  }
  const resources = await getResources(type);

  return (
    <main>
      <TypeFilter current={type} />
      {resources.length === 0 ? (
        <p>No resources of this type yet.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <li key={resource.id}>
              <ResourceCard
                slug={resource.slug}
                popular={false} // Not set properly yet
              />
            </li>
          ))}
        </ul>
      )}

      {/* FIX: Unfinished form, Check actions.ts for resources */}
      <form action={createResource}>
        <button type="submit">Create Resource</button>
      </form>
    </main>
  );
}
