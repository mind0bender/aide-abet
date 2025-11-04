import ModelManager, { type Model } from "./helpers/models";
import Game from "./lib/game";
import "./style.css";

const modelManager = new ModelManager();

try {
  const loadingResults: PromiseSettledResult<Model>[] =
    await modelManager.loadAllModels();
  const rejectedModels: PromiseRejectedResult[] = loadingResults.filter(
    (loadingResult: PromiseSettledResult<Model>): boolean =>
      loadingResult.status === "rejected"
  ) as PromiseRejectedResult[];
  rejectedModels.forEach((rejectedModel: PromiseRejectedResult): never => {
    throw new Error(`Failed to load model at ${rejectedModel.reason}`);
  });
  // models are be loaded
  const game: Game = new Game();
  game.init();
  console.log(game);
  game.run();
} catch (e: unknown) {
  console.error(e);
}
