import { readFileSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import CodeBlock from "@/components/CodeBlock";
import JsonLd from "@/components/JsonLd";
import PatternCard from "@/components/PatternCard";
import SlideIn from "@/components/SlideIn";
import { getCategory } from "@/data/categories";
import { getPattern, patterns } from "@/data/patterns";
import { createMetadata, SITE_NAME, SITE_URL } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Un slug qui n'est pas dans la liste renvoie la page 404
export const dynamicParams = false;

export function generateStaticParams() {
  return patterns.map((pattern) => ({ slug: pattern.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const pattern = getPattern(slug);
  if (!pattern) return {};

  return createMetadata(
    `${pattern.title} : cours et exemple TypeScript`,
    `${pattern.summary} Cours avec schéma, exemple en TypeScript, avantages et limites.`,
    `/patterns/${slug}`,
  );
}

export default async function PatternPage({ params }: Props) {
  const { slug } = await params;
  const pattern = getPattern(slug);
  if (!pattern) notFound();

  const category = getCategory(pattern.category);
  if (!category) notFound();

  // Le fichier est lu pendant le build, car la page est statique
  const code = readFileSync(path.join(process.cwd(), "data/exemples", `${slug}.ts`), "utf8");

  // Les deux cours suivants dans la liste (on revient au début à la fin)
  const index = patterns.indexOf(pattern);
  const otherPatterns = [1, 2].map((n) => patterns[(index + n) % patterns.length]);

  const url = `${SITE_URL}/patterns/${slug}`;

  // Données structurées pour les moteurs de recherche
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: pattern.title,
    description: pattern.summary,
    articleSection: category.name,
    inLanguage: "fr",
    url,
    image: `${SITE_URL}/images/${slug}.svg`,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Catalogue", item: `${SITE_URL}/patterns` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${SITE_URL}/categories/${category.slug}`,
      },
      { "@type": "ListItem", position: 4, name: pattern.title, item: url },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Catalogue", href: "/patterns" },
          { label: category.name, href: `/categories/${category.slug}` },
          { label: pattern.title },
        ]}
      />

      <article className="space-y-12">
        <header>
          <h1 className="text-4xl font-bold">{pattern.title}</h1>
          <p className="mt-4 text-lg text-muted">{pattern.summary}</p>
          <Image
            src={`/images/${slug}.svg`}
            alt={pattern.imageAlt}
            width={480}
            height={300}
            loading="eager"
            fetchPriority="high"
            className="mt-8 h-auto w-full max-w-2xl rounded border border-line"
          />
        </header>

        <SlideIn>
          <section>
            <h2 className="text-2xl font-bold">Problème résolu</h2>
            {pattern.problem.map((text) => (
              <p key={text} className="mt-4 max-w-prose">
                {text}
              </p>
            ))}
          </section>
        </SlideIn>

        <SlideIn>
          <section>
            <h2 className="text-2xl font-bold">Principe</h2>
            {pattern.principle.map((text) => (
              <p key={text} className="mt-4 max-w-prose">
                {text}
              </p>
            ))}
          </section>
        </SlideIn>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Exemple TypeScript</h2>
          <CodeBlock code={code} />
          <p className="mt-4 max-w-prose">{pattern.codeExplanation}</p>
        </section>

        <SlideIn>
          <section>
            <h2 className="text-2xl font-bold">Avantages et limites</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div className="rounded border border-line bg-white p-5">
                <h3 className="text-lg font-bold">Avantages</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {pattern.advantages.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded border border-line bg-white p-5">
                <h3 className="text-lg font-bold">Limites</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {pattern.limits.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </SlideIn>

        <SlideIn>
          <section>
            <h2 className="text-2xl font-bold">Cas d&apos;utilisation</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {pattern.useCases.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
        </SlideIn>
      </article>

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="text-2xl font-bold">Continuer avec un autre cours</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {otherPatterns.map((other) => (
            <PatternCard key={other.slug} pattern={other} />
          ))}
        </div>
        <Link
          href={`/categories/${category.slug}`}
          className="mt-6 inline-block py-1 font-medium text-blueprint underline underline-offset-4"
        >
          Retour à la catégorie {category.name}
        </Link>
      </section>
    </div>
  );
}
