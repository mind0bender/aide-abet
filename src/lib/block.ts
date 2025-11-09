import { Box, Vec3, Body, type Material } from "cannon-es";
import type { Model } from "../helpers/three/models";

export interface BlockOptions {
  position: Vec3;
  model: Model;
  material: Material;
  mass?: number;
  halfExtents?: Vec3;
  fixedRotation?: boolean;
  isStair?: boolean;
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
    isStair = false,
  }: BlockOptions) {
    this.mesh = model.clone();
    this.body = new Body({
      mass,
      material,
      fixedRotation,
    });
    if (isStair) {
      const s1: Box = new Box(halfExtents.vmul(new Vec3(0.8, 0.01, 0.4)));
      const s2: Box = new Box(halfExtents.vmul(new Vec3(0.8, 0.01, 0.4)));
      this.body.addShape(s1, new Vec3(0, 0.5, -0.3));
      this.body.addShape(s2, new Vec3(0, 0, 0.15));
    } else {
      const shape: Box = new Box(halfExtents);
      this.body.addShape(shape);
    }

    this.body.position = position;

    this.material = material;
  }
  updateMeshToBody(): void {
    this.mesh.position.copy(this.body.position);
    this.mesh.quaternion.copy(this.body.quaternion);
  }
}
