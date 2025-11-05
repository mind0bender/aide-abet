import { Vec3 } from "cannon-es";
import type Player from "../../lib/player";

export default class GameController {
  private keysPressed: Set<string> = new Set<string>();
  constructor() {
    window.addEventListener("keydown", this.keyDownHandler.bind(this));
    window.addEventListener("keyup", this.keyUpHandler.bind(this));
  }
  private keyDownHandler(e: KeyboardEvent): void {
    this.keysPressed.add(e.key);
  }
  private keyUpHandler(e: KeyboardEvent): void {
    this.keysPressed.delete(e.key);
  }
  hasKeyPressed(key: string): boolean {
    return this.keysPressed.has(key);
  }
  control(player: Player): void {
    if (!player.isOnGround()) return;
    console.log("can move");
    if (this.keysPressed.has("ArrowUp")) {
      player.applyImpulse(new Vec3(-10, 5, 0));
    }
    if (this.keysPressed.has("ArrowDown")) {
      player.applyImpulse(new Vec3(10, 5, 0));
    }
    if (this.keysPressed.has("ArrowRight")) {
      player.applyImpulse(new Vec3(0, 5, -10));
    }
    if (this.keysPressed.has("ArrowLeft")) {
      player.applyImpulse(new Vec3(0, 5, 10));
    }
    if (this.keysPressed.has(" ")) {
      player.applyImpulse(new Vec3(0, 10, 0));
    }
  }
}
