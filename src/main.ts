import { Vec3 } from "cannon-es";
import ModelManager, { type Model } from "./helpers/three/models";
import Game from "./lib/game";
import "./style.css";
import MaterialManager from "./helpers/cannon/materials";

try {
  const loadingResults: PromiseSettledResult<Model>[] =
    await ModelManager.loadAllModels();
  const rejectedModels: PromiseRejectedResult[] = loadingResults.filter(
    (loadingResult: PromiseSettledResult<Model>): boolean =>
      loadingResult.status === "rejected"
  ) as PromiseRejectedResult[];
  rejectedModels.forEach((rejectedModel: PromiseRejectedResult): never => {
    throw new Error(`Failed to load model at ${rejectedModel.reason}`);
  });
  // model loading done
  const game: Game = new Game();
  game.init();

  game.spawnBlock({
    position: new Vec3(0, 0.5, 0),
    model: ModelManager.getModel("dirt"),
    material: MaterialManager.getMaterial("block"),
    mass: 0,
  });
  game.spawnBlock({
    position: new Vec3(0, 1.5, -1),
    model: ModelManager.getModel("dirt"),
    material: MaterialManager.getMaterial("block"),
    mass: 0,
  });

  game.spawnPlayer({
    mass: 2,
    material: MaterialManager.getMaterial("player"),
    model: ModelManager.getModel("stone"),
    position: new Vec3(0, 2, 0),
    halfExtents: new Vec3(0.4, 0.4, 0.4),
  });

  game.start();
} catch (e: unknown) {
  console.error(e);
}
