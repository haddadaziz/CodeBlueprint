import ViewerLoader from "@/components/ViewerLoader";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Visualiseur 3D de fichiers GLB",
  "Ouvre un modèle 3D au format .glb depuis ton appareil et regarde-le dans le navigateur, sans l'envoyer sur un serveur.",
  "/visualiseur-3d",
);

export default function ViewerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold">Visualiseur 3D</h1>
      <p className="mt-4 mb-8 max-w-prose text-lg text-muted">
        Choisis un fichier .glb sur ton appareil pour le voir en 3D. Le fichier reste dans ton
        navigateur : il n&apos;est ni envoyé ni enregistré.
      </p>
      <ViewerLoader />
    </div>
  );
}
