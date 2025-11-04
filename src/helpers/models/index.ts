import type { Group, Object3DEventMap } from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/Addons.js";

const modelLoader = new GLTFLoader();

const modelNames = [
  "dirt",
  "water",
  "stone",
  "stair",
  "railing",
  "portal",
] as const;

type ModelName = (typeof modelNames)[number];

export type Model = Group<Object3DEventMap>;

type ModelRegistry = {
  [name in ModelName]: Model | null;
};

export default class ModelManager {
  private models: ModelRegistry = {
    dirt: null,
    water: null,
    portal: null,
    railing: null,
    stair: null,
    stone: null,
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
  loadAllModels(): Promise<PromiseSettledResult<Model>[]> {
    const modelPathMap: { [k in ModelName]: string } = {
      dirt: "/public/assets/models/dirt.glb",
      water: "/public/assets/models/water.glb",
      portal: "/public/assets/models/portal.glb",
      railing: "/public/assets/models/railing.glb",
      stair: "/public/assets/models/stair.glb",
      stone: "/public/assets/models/stone.glb",
    };
    return Promise.allSettled(
      modelNames.map((modelName: ModelName): Promise<Model> => {
        return ModelManager.loadModel(modelPathMap[modelName]).then(
          (model: Model): Model => {
            this.models[modelName] = model;
            return model;
          }
        );
      })
    );
  }
  getModel(name: ModelName): Model {
    if (!this.models[name]) throw new Error(`Model is not yet loaded.`);
    return this.models[name];
  }
}
