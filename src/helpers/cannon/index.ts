import { Body, Plane, Vec3, World } from "cannon-es";
import MaterialManager from "./materials";
import Block from "../../lib/block";

export default class GamePhysics {
  world: World = new World({
    gravity: new Vec3(0, -9.82 * 2, 0),
  });
  init(): void {
    // create a ground for blocks to rest upon
    const ground: Body = new Body({
      shape: new Plane(),
      position: new Vec3(0, -2, 0),
      material: MaterialManager.getMaterial("block"),
    });
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(ground);

    MaterialManager.addMaterialsToWorld(this.world);
  }
  addBlock(block: Block): void {
    this.world.addBody(block.body);
  }
  step(): void {
    this.world.fixedStep();
  }
}
