import DeveloperTemplate from "@/templates/developer/Template";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function TemplatePage({ params }: Props) {
  const { slug } = await params;

  switch (slug) {
    case "developer":
      return <DeveloperTemplate />;

    default:
      return <div>Template Not Found</div>;
  }
}
