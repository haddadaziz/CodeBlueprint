import Link from "next/link";
import { getCategory } from "@/data/categories";
import type { Pattern } from "@/data/patterns";
import { borderColors, textColors } from "@/lib/colors";
import SlideIn from "./SlideIn";

export default function PatternCard({ pattern }: { pattern: Pattern }) {
  const category = getCategory(pattern.category);

  return (
    <SlideIn hover className="h-full">
      <article
        className={`flex h-full flex-col rounded border border-t-4 border-line bg-white p-5 ${borderColors[pattern.category]}`}
      >
        <h3 className="text-xl font-bold">{pattern.title}</h3>
        <p className={`mt-1 text-sm font-medium ${textColors[pattern.category]}`}>
          {category?.name}
        </p>
        <p className="mt-3 mb-5 text-muted">{pattern.summary}</p>
        <Link
          href={`/patterns/${pattern.slug}`}
          className="mt-auto self-start font-medium text-blueprint underline underline-offset-4"
        >
          Lire le cours {pattern.title}
        </Link>
      </article>
    </SlideIn>
  );
}
