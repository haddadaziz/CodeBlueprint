"use client";

import dynamic from "next/dynamic";

// Three.js est une grosse bibliothèque, on la charge seulement sur cette page
const GlbViewer = dynamic(() => import("./GlbViewer"), {
  ssr: false,
  loading: () => <p>Chargement du visualiseur...</p>,
});

export default function ViewerLoader() {
  return <GlbViewer />;
}
