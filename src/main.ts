import { Vec3 } from "cannon-es";
import ModelManager from "./helpers/three/models";
import Game from "./lib/game";
import "./style.css";
import MaterialManager from "./helpers/cannon/materials";
import type { BlockOptions } from "./lib/block";
import GameMap from "./lib/map";

try {
  await ModelManager.loadAllModels();
  // model loading done
  const game: Game = new Game();
  game.init();

  const blockOpts: BlockOptions[] = await GameMap.fromJSON("test");

  blockOpts.forEach((blockOpt: BlockOptions): void => {
    game.spawnBlock(blockOpt);
  });

  // game.spawnBlock({
  //   position: new Vec3(0, 0.5, 0),
  //   model: ModelManager.getModel("dirt"),
  //   material: MaterialManager.getMaterial("block"),
  //   mass: 0,
  // });
  // game.spawnBlock({
  //   position: new Vec3(0, 1.5, -1),
  //   model: ModelManager.getModel("dirtTop"),
  //   material: MaterialManager.getMaterial("block"),
  //   mass: 0,
  // });

  game.spawnPlayer({
    mass: 4,
    material: MaterialManager.getMaterial("player"),
    model: ModelManager.getModel("lambu"),
    position: new Vec3(-5, 10, 2),
    halfExtents: new Vec3(0.4, 0.8, 0.4),
  });

  game.spawnPlayer({
    mass: 4,
    material: MaterialManager.getMaterial("player"),
    model: ModelManager.getModel("chotu"),
    position: new Vec3(-5, 2, -4),
    halfExtents: new Vec3(0.4, 0.4, 0.4),
  });

  game.start();
} catch (e: unknown) {
  console.error(e);
}
