import * as THREE from 'three';

/** Shadows on, and metalness/roughness kept in a range that reads well under the scene lights. */
export function setupMaterials(model: THREE.Group): void {
  model.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;

      if (child.material instanceof THREE.MeshStandardMaterial) {
        child.material.metalness = Math.min(child.material.metalness ?? 0.5, 0.8);
        child.material.roughness = Math.max(child.material.roughness ?? 0.5, 0.2);
      }

      if (Array.isArray(child.material)) {
        child.material.forEach((mat) => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.metalness = Math.min(mat.metalness ?? 0.5, 0.8);
            mat.roughness = Math.max(mat.roughness ?? 0.5, 0.2);
          }
        });
      }
    }
  });
}
