import { Body, Plane, Vec3, World } from "cannon-es";
import MaterialManager from "./materials";
import type { Model } from "../models";

interface Block {
  mesh: Model;
  body: Body;
}

export default class GamePhysics {
  world: World = new World({
    gravity: new Vec3(0, -9.82, 0),
  });
  materialManager: MaterialManager = new MaterialManager();
  constructor() {
    this.initPhysics();
  }

  private initPhysics(): void {
    // create a ground for blocks to rest upon
    const ground: Body = new Body({
      shape: new Plane(),
    });
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(ground);

    this.materialManager.addMaterialsToWorld(this.world);
  }
}
