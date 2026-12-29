import PatternCard from "@/components/PatternCard";
import { categories } from "@/data/categories";
import { getPatternsByCategory } from "@/data/patterns";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Catalogue des Design Patterns",
  "Tous les cours du site : Singleton, Factory Method, Adapter, Decorator, Observer et Strategy.",
  "/patterns",
);

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold">Catalogue des Design Patterns</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">
        Choisis un pattern pour lire le cours. Si tu débutes, commence par Strategy ou Singleton,
        ce sont les plus faciles à comprendre.
      </p>

      {categories.map((category) => (
        <section key={category.slug} className="mt-12">
          <h2 className="text-2xl font-bold">{category.frenchName}</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {getPatternsByCategory(category.slug).map((pattern) => (
              <PatternCard key={pattern.slug} pattern={pattern} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
