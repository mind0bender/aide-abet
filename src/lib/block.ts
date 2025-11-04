import { Box, Vec3, Body, type Material } from "cannon-es";
import type { Model } from "../helpers/models";

export interface BlockOptions {
  position: Vec3;
  model: Model;
  material: Material;
  mass: number;
}

export default class Block {
  mesh: Model;
  body: Body;
  material: Material;
  constructor(mesh: Model, body: Body, material: Material) {
    this.mesh = mesh;
    this.body = body;
    this.material = material;
  }

  static createBlock({
    position,
    model,
    material,
    mass = 0,
  }: BlockOptions): Block {
    const newMesh: Model = model.clone();
    const shape: Box = new Box(new Vec3(0.5, 0.5, 0.5));
    const body: Body = new Body({
      mass,
      shape,
      material,
    });
    body.position = position;
    return new Block(newMesh, body, material);
  }
  updateMeshToBody(): void {
    this.mesh.position.copy(this.body.position);
    this.mesh.quaternion.copy(this.body.quaternion);
  }
}
