import { Box, Vec3, Body, type Material } from "cannon-es";
import type { Model } from "../helpers/three/models";

export interface BlockOptions {
  position: Vec3;
  model: Model;
  material: Material;
  mass?: number;
  halfExtents?: Vec3;
  fixedRotation?: boolean;
}

export default class Block {
  mesh: Model;
  body: Body;
  material: Material;
  constructor({
    position,
    model,
    material,
    halfExtents = new Vec3(0.5, 0.5, 0.5),
    mass = 0,
    fixedRotation = false,
  }: BlockOptions) {
    this.mesh = model.clone();
    const shape: Box = new Box(halfExtents);
    this.body = new Body({
      mass,
      shape,
      material,
      fixedRotation,
    });
    this.body.position = position;

    this.material = material;
  }
  updateMeshToBody(): void {
    this.mesh.position.copy(this.body.position);
    // this.mesh.quaternion.copy(this.body.quaternion);
  }
}
