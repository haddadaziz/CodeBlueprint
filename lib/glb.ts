import { Box3, Material, Mesh, Object3D, PerspectiveCamera, Sphere, Texture } from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Un vrai fichier GLB commence toujours par les lettres "glTF"
export function isGlb(buffer: ArrayBuffer) {
  const firstLetters = new TextDecoder().decode(buffer.slice(0, 4));
  return firstLetters === "glTF";
}

// Place la caméra pour voir le modèle en entier
export function frameModel(model: Object3D, camera: PerspectiveCamera, controls: OrbitControls) {
  const sphere = new Box3().setFromObject(model).getBoundingSphere(new Sphere());
  const radius = sphere.radius || 1;

  // Sur un écran étroit, c'est la largeur qui limite
  const angle = (camera.fov * Math.PI) / 360;
  const distance = radius / Math.sin(angle) / Math.min(1, camera.aspect);

  camera.position.set(
    sphere.center.x + distance * 0.5,
    sphere.center.y + distance * 0.4,
    sphere.center.z + distance * 0.8,
  );
  camera.near = distance / 100;
  camera.far = distance * 100;
  camera.updateProjectionMatrix();

  controls.target.copy(sphere.center);
  controls.update();
}

// Three.js ne libère pas la mémoire tout seul, il faut appeler dispose()
export function disposeModel(model: Object3D) {
  model.traverse((object) => {
    if (!(object instanceof Mesh)) return;

    object.geometry.dispose();

    const materials: Material[] = Array.isArray(object.material)
      ? object.material
      : [object.material];

    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value instanceof Texture) value.dispose();
      });
      material.dispose();
    });
  });
}
