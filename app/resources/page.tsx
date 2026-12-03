import ResourceCard from "@/app/resources/resource-card";
import { getResources } from "@/lib/data";
import { notFound } from "next/navigation";
import TypeFilter from "./type-filter";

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
    // Mobile first design
    <main>
      <TypeFilter current={type} />
      {resources.length === 0 ? (
        <p>No resources of this type yet.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <li key={resource.id}>
              <ResourceCard
                resource={resource}
                popular={false} // Not set properly yet
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
