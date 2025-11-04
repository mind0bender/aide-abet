import { ContactMaterial, Material, World } from "cannon-es";

const materialNames = ["block", "player"] as const;

export type MaterialName = (typeof materialNames)[number];

export type MaterialRegistry = {
  [name in MaterialName]: Material;
};

export default class MaterialManager {
  private materials: MaterialRegistry = {
    block: new Material("block"),
    player: new Material("player"),
  };
  private contactMaterial: ContactMaterial = new ContactMaterial(
    this.getMaterial("block"),
    this.getMaterial("player"),
    {
      friction: 0.0025,
    }
  );
  getMaterial(name: MaterialName): Material {
    if (!this.materials[name]) throw new Error(`Material is not yet created`);
    return this.materials[name];
  }
  getContactMaterial(): ContactMaterial {
    if (!this.contactMaterial)
      throw new Error(`Contact material is not yet created`);
    return this.contactMaterial;
  }
  addMaterialsToWorld(world: World): void {
    world.addContactMaterial(this.contactMaterial);
  }
}
