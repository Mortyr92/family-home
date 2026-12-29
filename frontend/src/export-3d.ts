// The house as a .glb file for other 3D programs: the colors of the house itself, without the light of this moment.
import { Group, Mesh, type Object3D } from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { FloorModel } from "./floor";
import type { House } from "./house";

/** Larger faces than on screen: there is no light to work out, so the file stays small. */
const CELL = 2;

export function houseObject(house: House): { root: Group; dispose(): void } {
  const root = new Group(), models: FloorModel[] = [];
  root.name = "house";
  let level = 0;
  for (const floor of house.floors) {
    const model = new FloorModel(house, floor, CELL, level);
    models.push(model);
    const part = model.plain();
    part.name = floor.name; part.position.y = level; root.add(part);
    level += floor.height + 0.28;
  }
  return {
    root,
    dispose() {
      root.traverse((child: Object3D) => { const mesh = child as Mesh; if (mesh.isMesh) { mesh.geometry.dispose(); (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach(material => material.dispose()); } });
      for (const model of models) model.dispose();
    },
  };
}

export async function houseGlb(house: House): Promise<ArrayBuffer> {
  const object = houseObject(house);
  try { return await new GLTFExporter().parseAsync(object.root, { binary: true }) as ArrayBuffer; }
  finally { object.dispose(); }
}

