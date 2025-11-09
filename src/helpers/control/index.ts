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
  control(player: Player, moveFactor: number = 128): void {
    const jumping: boolean = this.keysPressed.has(" ");
    if (!player.isOnGround()) return;
    // player.snap();
    const impulse: Vec3 = new Vec3(0, 0, 0);
    if (this.keysPressed.has("ArrowUp")) {
      player.setDirection(new Vec3(-1, 0, 0));
      impulse.x -= moveFactor;
      // impulse.y += 3;
    } else if (this.keysPressed.has("ArrowDown")) {
      player.setDirection(new Vec3(1, 0, 0));
      impulse.x += moveFactor;
      // impulse.y += 3;
    } else if (this.keysPressed.has("ArrowRight")) {
      player.setDirection(new Vec3(0, 0, -1));
      impulse.z -= moveFactor;
      // impulse.y += 3;
    } else if (this.keysPressed.has("ArrowLeft")) {
      player.setDirection(new Vec3(0, 0, 1));
      impulse.z += moveFactor;
      // impulse.y += 3;
    }
    if (jumping) {
      impulse.x /= 1.5;
      impulse.z /= 1.5;
      impulse.y = 16 * 2;
      // impulse.y = 28;
    }
    player.applyImpulse(impulse);
  }
}
