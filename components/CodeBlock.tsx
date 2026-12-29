import { codeToHtml } from "shiki";

// La coloration est faite au build, il n'y a pas de JavaScript envoyé au navigateur
export default async function CodeBlock({ code }: { code: string }) {
  const html = await codeToHtml(code, {
    lang: "typescript",
    theme: "github-dark-default",
  });

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
