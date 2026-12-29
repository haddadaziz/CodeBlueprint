export default function JsonLd({ data }: { data: object }) {
  // On remplace "<" pour ne pas pouvoir fermer la balise script
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
