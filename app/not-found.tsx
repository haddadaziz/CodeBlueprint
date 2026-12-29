import Link from "next/link";

export const metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
      <h1 className="text-4xl font-bold">Page introuvable</h1>
      <p className="mt-4 text-lg text-muted">
        Cette page n&apos;existe pas (erreur 404). L&apos;adresse est peut-être mal écrite.
      </p>
      <div className="mt-8 flex flex-wrap gap-6">
        <Link href="/" className="rounded bg-blueprint px-6 py-3 font-bold text-white">
          Retour à l&apos;accueil
        </Link>
        <Link href="/patterns" className="py-3 text-blueprint underline underline-offset-4">
          Voir le catalogue
        </Link>
      </div>
    </div>
  );
}
