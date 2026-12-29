"use client";

import { useEffect, useRef, useState } from "react";
import {
  AmbientLight,
  Color,
  DirectionalLight,
  Object3D,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { disposeModel, frameModel, isGlb } from "@/lib/glb";

type Viewer = {
  scene: Scene;
  camera: PerspectiveCamera;
  controls: OrbitControls;
};

export default function GlbViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const modelRef = useRef<Object3D | null>(null);

  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Création de la scène 3D, une seule fois
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true });
    } catch {
      return; // WebGL n'est pas disponible, le message est affiché au choix du fichier
    }

    const scene = new Scene();
    scene.background = new Color("#e6edf7");
    scene.add(new AmbientLight("#ffffff", 1.5));
    const light = new DirectionalLight("#ffffff", 3);
    light.position.set(3, 5, 4);
    scene.add(light);

    const camera = new PerspectiveCamera(45, 1);
    const controls = new OrbitControls(camera, renderer.domElement);
    viewerRef.current = { scene, camera, controls };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // La scène garde la taille de son bloc
    const observer = new ResizeObserver(() => {
      renderer.setSize(container.clientWidth, container.clientHeight);
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
    });
    observer.observe(container);

    renderer.setAnimationLoop(() => renderer.render(scene, camera));

    // Nettoyage quand on quitte la page
    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      controls.dispose();
      if (modelRef.current) disposeModel(modelRef.current);
      modelRef.current = null;
      viewerRef.current = null;
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // permet de choisir deux fois le même fichier
    if (!file) return;

    setError("");

    if (!viewerRef.current) {
      setError("Ton navigateur ne peut pas afficher de 3D (WebGL n'est pas disponible).");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".glb")) {
      setError(`« ${file.name} » n'est pas un fichier .glb.`);
      return;
    }

    setLoading(true);
    try {
      const buffer = await file.arrayBuffer();
      if (!isGlb(buffer)) throw new Error("Ce n'est pas un GLB");

      const gltf = await new GLTFLoader().parseAsync(buffer, "");

      const viewer = viewerRef.current;
      if (!viewer) {
        // On a quitté la page pendant le chargement
        disposeModel(gltf.scene);
        return;
      }

      // On enlève l'ancien modèle avant d'afficher le nouveau
      if (modelRef.current) {
        viewer.scene.remove(modelRef.current);
        disposeModel(modelRef.current);
      }

      viewer.scene.add(gltf.scene);
      modelRef.current = gltf.scene;
      frameModel(gltf.scene, viewer.camera, viewer.controls);
      setFileName(file.name);
    } catch {
      setError(`Impossible de lire « ${file.name} ». Le fichier est abîmé ou compressé.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <label
        className={`inline-block rounded px-6 py-3 font-bold text-white focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-[#e08a00] ${loading ? "bg-muted" : "cursor-pointer bg-blueprint"}`}
      >
        {fileName ? "Choisir un autre fichier" : "Choisir un fichier .glb"}
        <input
          type="file"
          accept=".glb"
          className="sr-only"
          onChange={handleFile}
          disabled={loading}
        />
      </label>

      {error && (
        <p role="alert" className="mt-4 rounded border border-red-700 bg-red-50 p-4 text-red-800">
          {error}
        </p>
      )}

      <p role="status" className="mt-4 text-muted">
        {loading && "Chargement du modèle..."}
        {!loading && fileName && `Modèle affiché : ${fileName}`}
        {!loading && !fileName && "Aucun modèle pour le moment."}
      </p>

      <div
        ref={containerRef}
        role="img"
        aria-label={fileName ? `Modèle 3D ${fileName}` : "Zone d'affichage du modèle 3D"}
        className="mt-4 h-[60vh] min-h-80 overflow-hidden rounded border border-line"
      />
      <p className="mt-3 text-sm text-muted">
        Fais glisser pour tourner autour du modèle. Utilise la molette ou deux doigts pour zoomer.
      </p>
    </div>
  );
}
