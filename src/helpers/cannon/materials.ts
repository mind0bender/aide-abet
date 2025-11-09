import { ContactMaterial, Material, World } from "cannon-es";

const materialNames = ["block", "player"] as const;

export type MaterialName = (typeof materialNames)[number];

export type MaterialRegistry = {
  [name in MaterialName]: Material;
};

export default class MaterialManager {
  private static materials: MaterialRegistry = {
    block: new Material("block"),
    player: new Material("player"),
  };
  private static contactMaterial: ContactMaterial = new ContactMaterial(
    MaterialManager.getMaterial("block"),
    MaterialManager.getMaterial("player"),
    {
      // friction: 0.0025,
      friction: 1,
      restitution: 0.001,
    }
  );
  static getMaterial(name: MaterialName): Material {
    if (!MaterialManager.materials[name])
      throw new Error(`Material is not yet created`);
    return MaterialManager.materials[name];
  }
  static getContactMaterial(): ContactMaterial {
    if (!MaterialManager.contactMaterial)
      throw new Error(`Contact material is not yet created`);
    return MaterialManager.contactMaterial;
  }
  static addMaterialsToWorld(world: World): void {
    world.addContactMaterial(MaterialManager.contactMaterial);
  }
}
