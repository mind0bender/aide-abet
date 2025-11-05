import type { Vec3 } from "cannon-es";
import Block from "./block";

export default class Player {
  private block: Block;
  constructor(block: Block) {
    this.block = block;
  }
  applyForce(force: Vec3): void {
    this.block.body.applyForce(force);
  }
  applyImpulse(impulse: Vec3): void {
    this.block.body.applyImpulse(impulse);
  }
  isOnGround(): boolean {
    // either on ground or the jump peak
    return this.block.body.velocity.almostZero(0.01);
  }
}
