import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import PatternCard from "@/components/PatternCard";
import { categories, getCategory } from "@/data/categories";
import { getPatternsByCategory } from "@/data/patterns";
import { textColors } from "@/lib/colors";
import { createMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Un slug qui n'est pas dans la liste renvoie la page 404
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  return createMetadata(
    `${category.name} : ${category.frenchName.toLowerCase()}`,
    `${category.summary} Découvre les cours de la catégorie ${category.name}.`,
    `/categories/${slug}`,
  );
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Catalogue", href: "/patterns" },
          { label: category.name },
        ]}
      />
      <h1 className="text-4xl font-bold">{category.name}</h1>
      <p className={`mt-2 text-lg font-medium ${textColors[slug]}`}>{category.frenchName}</p>
      <div className="mt-5 max-w-prose space-y-4">
        {category.description.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Les cours de cette catégorie</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {getPatternsByCategory(slug).map((pattern) => (
            <PatternCard key={pattern.slug} pattern={pattern} />
          ))}
        </div>
      </section>
    </div>
  );
}
