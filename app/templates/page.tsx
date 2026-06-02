import Link from "next/link";

const templates = [
  {
    slug: "developer",
    name: "Developer",
  },
  {
    slug: "minimal",
    name: "Minimal",
  },
  {
    slug: "agency",
    name: "Agency",
  },
];

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-7xl p-10">
      <h1 className="mb-10 text-5xl font-bold">Templates</h1>

      <div className="grid gap-6 md:grid-cols-3">
        {templates.map((template) => (
          <Link
            key={template.slug}
            href={`/template/${template.slug}`}
            className="
            rounded-3xl
            border
            p-8
            transition
            hover:shadow-xl
            "
          >
            <h2 className="text-2xl font-bold">{template.name}</h2>

            <p className="mt-3 text-gray-500">Preview Template</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
