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
  "portal",
  "lambu",
] as const;

type ModelName = (typeof modelNames)[number];

export type Model = Group<Object3DEventMap>;

type ModelRegistry = {
  [name in ModelName]: Model | null;
};

export default class ModelManager {
  private static models: ModelRegistry = {
    dirtTop: null,
    dirt: null,
    grass: null,
    water: null,
    portal: null,
    railing: null,
    stair: null,
    stone: null,
    lambu: null,
  };
  static loadModel(path: string): Promise<Model> {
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
  static loadAllModels(): Promise<PromiseSettledResult<Model>[]> {
    const modelPathMap: { [k in ModelName]: string } = {
      dirtTop: "/assets/models/dirtTop.glb",
      dirt: "/assets/models/dirt.glb",
      grass: "/assets/models/grass.glb",
      water: "/assets/models/water.glb",
      portal: "/assets/models/portal.glb",
      railing: "/assets/models/railing.glb",
      stair: "/assets/models/stair.glb",
      stone: "/assets/models/stone.glb",
      lambu: "/assets/models/lambu.glb",
    };
    return Promise.allSettled(
      modelNames.map((modelName: ModelName): Promise<Model> => {
        return ModelManager.loadModel(modelPathMap[modelName]).then(
          (model: Model): Model => {
            ModelManager.models[modelName] = model;
            return model;
          }
        );
      })
    );
  }
  static getModel(name: ModelName): Model {
    if (!ModelManager.models[name]) throw new Error(`Model is not yet loaded.`);
    return ModelManager.models[name];
  }
}
