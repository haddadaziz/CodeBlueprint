import Link from "next/link";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-muted sm:px-6 md:flex-row md:justify-between">
        <p>CodeBlueprint, des cours gratuits sur les Design Patterns.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          <li>
            <Link href="/patterns" className="underline underline-offset-4 hover:text-ink">
              Catalogue
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/categories/${category.slug}`}
                className="underline underline-offset-4 hover:text-ink"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
