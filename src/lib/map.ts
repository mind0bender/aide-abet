import { Vec3 } from "cannon-es";
import type { BlockOptions } from "./block";
import ModelManager, { type ModelName } from "../helpers/three/models";
import MaterialManager from "../helpers/cannon/materials";

interface MapBlockOptions {
  position: {
    x: number;
    y: number;
    z: number;
  };
  name: ModelName;
}

interface MapPlayerOptions {
  position: MapBlockOptions["position"];
  halfExtent?: Vec3;
  modelName: ModelName;
}

interface MapData {
  blocks: MapBlockOptions[];
  players: MapPlayerOptions[];
}

export default class GameMap {
  private static maps: Record<string, MapData> | null = null;
  private static loadAllMaps(): Record<string, MapData> {
    if (this.maps) return this.maps;
    this.maps = import.meta.glob<MapData>("./maps/*.json", {
      eager: true,
    });
    return this.maps;
  }
  static async fromJSON(mapName: string): Promise<BlockOptions[]> {
    this.maps = this.loadAllMaps();
    console.log(this.maps);
    const mapData: MapData = this.maps[`./maps/${mapName}.json`];
    await ModelManager.loadAllModels();
    return mapData.blocks.map(
      (block: MapBlockOptions): BlockOptions => ({
        model: ModelManager.getModel(block.name),
        material: MaterialManager.getMaterial("block"),
        position: new Vec3(
          block.position.x,
          block.position.y - 2,
          block.position.z
        ),
        isStair: block.name === "stair",
      })
    );
  }
}
