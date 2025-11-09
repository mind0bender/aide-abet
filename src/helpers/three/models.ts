import type { Group, Object3DEventMap } from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/Addons.js";

const modelLoader = new GLTFLoader();

const modelNames = [
  "dirtTop",
  "dirt",
  "grass",
  "water",
  "stone",
  "stair",
  "railing",
  "finish",
  "lambu",
  "chotu",
] as const;

export type ModelName = (typeof modelNames)[number];

export type Model = Group<Object3DEventMap>;

type ModelRegistry = {
  [name in ModelName]: Model | null;
};

export default class ModelManager {
  static models: ModelRegistry = {
    dirtTop: null,
    dirt: null,
    grass: null,
    water: null,
    finish: null,
    railing: null,
    stair: null,
    stone: null,
    lambu: null,
    chotu: null,
  };
  private static loaded: boolean = false;
  private static loadModel(path: string): Promise<Model> {
    return new Promise<Model>(
      (
        resolve: (value: Model) => void,
        reject: (reason: any) => void
      ): void => {
        modelLoader.load(
          path,
          (gltf: GLTF): void => resolve(gltf.scene),
          undefined,
          (): void => reject(path)
        );
      }
    );
  }
  static async loadAllModels(): Promise<ModelRegistry> {
    if (this.loaded) return Promise.resolve(this.models);
    const modelPathMap: { [k in ModelName]: string } = {
      dirtTop: "/assets/models/dirtTop.glb",
      dirt: "/assets/models/dirt.glb",
      grass: "/assets/models/grass.glb",
      water: "/assets/models/water.glb",
      finish: "/assets/models/finish.glb",
      railing: "/assets/models/railing.glb",
      stair: "/assets/models/stair.glb",
      stone: "/assets/models/stone.glb",
      lambu: "/assets/models/lambu.glb",
      chotu: "/assets/models/chotu.glb",
    };
    const loadPromise: Promise<PromiseSettledResult<Model>[]> =
      Promise.allSettled(
        modelNames.map((modelName: ModelName): Promise<Model> => {
          return ModelManager.loadModel(modelPathMap[modelName]).then(
            (model: Model): Model => {
              ModelManager.models[modelName] = model;
              return model;
            }
          );
        })
      );
    loadPromise.then((): void => {
      this.loaded = true;
    });
    const loadingResults: PromiseSettledResult<Model>[] = await loadPromise;
    const rejectedModels: PromiseRejectedResult[] = loadingResults.filter(
      (loadingResult: PromiseSettledResult<Model>): boolean =>
        loadingResult.status === "rejected"
    ) as PromiseRejectedResult[];
    rejectedModels.forEach((rejectedModel: PromiseRejectedResult): never => {
      throw new Error(`Failed to load model at ${rejectedModel.reason}`);
    });

    return Promise.resolve(this.models);
  }
  static getModel(name: ModelName): Model {
    if (!ModelManager.models[name]) {
      if (name in ModelManager.models) {
        throw new Error(`Model is not yet loaded.`);
      }
      throw new Error(`Unknown model requested.
model: ${name}`);
    }

    return ModelManager.models[name];
  }
}
