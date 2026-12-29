import Image from "next/image";
import Link from "next/link";
import SlideIn from "@/components/SlideIn";
import { categories } from "@/data/categories";
import { getPatternsByCategory } from "@/data/patterns";
import { borderColors, textColors } from "@/lib/colors";
import { createMetadata } from "@/lib/metadata";

export const metadata = {
  ...createMetadata(
    "CodeBlueprint : apprendre les Design Patterns en TypeScript",
    "Des cours gratuits et simples pour découvrir les Design Patterns, avec des schémas et des exemples en TypeScript.",
    "/",
  ),
  // Sur l'accueil on ne veut pas ajouter "| CodeBlueprint" à la fin
  title: { absolute: "CodeBlueprint : apprendre les Design Patterns en TypeScript" },
};

export default function HomePage() {
  return (
    <>
      <section className="blueprint-grid text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl">
              Les Design Patterns expliqués simplement
            </h1>
            <p className="mt-5 max-w-prose text-lg">
              Des cours gratuits pour comprendre les Design Patterns : un problème concret, un
              schéma et un exemple en TypeScript à chaque fois.
            </p>
            <Link
              href="/patterns"
              className="mt-8 inline-block rounded bg-white px-6 py-3 font-bold text-blueprint hover:bg-paper"
            >
              Voir tous les cours
            </Link>
          </div>
          <Image
            src="/images/observer.svg"
            alt="Exemple de schéma : une chaîne envoie une notification à Sara et à Omar."
            width={480}
            height={300}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full rounded"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SlideIn className="mt-16">
          <section className="max-w-3xl">
            <h2 className="text-3xl font-bold">C&apos;est quoi un Design Pattern ?</h2>
            <p className="mt-4">
              C&apos;est une solution connue à un problème qui revient souvent quand on programme.
              Ce n&apos;est pas du code à copier-coller, mais plutôt un plan : on comprend
              l&apos;idée, puis on l&apos;adapte à son projet.
            </p>
            <p className="mt-4">
              Les connaître aide à mieux organiser son code, et aussi à se comprendre dans une
              équipe. Dire «&nbsp;j&apos;ai utilisé un Observer&nbsp;» est plus rapide que d&apos;expliquer
              toutes les classes.
            </p>
          </section>
        </SlideIn>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">Les trois catégories</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <SlideIn key={category.slug} hover>
                <article
                  className={`flex h-full flex-col rounded border border-t-4 border-line bg-white p-5 ${borderColors[category.slug]}`}
                >
                  <h3 className="text-xl font-bold">{category.name}</h3>
                  <p className={`mt-1 text-sm font-medium ${textColors[category.slug]}`}>
                    {category.frenchName}
                  </p>
                  <p className="mt-3 text-muted">{category.summary}</p>
                  <ul className="mt-3 mb-5 list-disc pl-5">
                    {getPatternsByCategory(category.slug).map((pattern) => (
                      <li key={pattern.slug}>
                        <Link
                          href={`/patterns/${pattern.slug}`}
                          className="inline-block py-1 underline underline-offset-4"
                        >
                          {pattern.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="mt-auto self-start font-medium text-blueprint underline underline-offset-4"
                  >
                    Voir la catégorie {category.name}
                  </Link>
                </article>
              </SlideIn>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
