import { Vec3 } from "cannon-es";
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
  setDirection(dir: Vec3): void {
    if (dir.x === 1) {
      this.block.body.quaternion.setFromAxisAngle(new Vec3(0, 1, 0), 0);
    } else if (dir.x === -1) {
      this.block.body.quaternion.setFromAxisAngle(new Vec3(0, 1, 0), Math.PI);
    } else if (dir.z === 1) {
      this.block.body.quaternion.setFromAxisAngle(
        new Vec3(0, 1, 0),
        -Math.PI / 2
      );
    } else if (dir.z === -1) {
      this.block.body.quaternion.setFromAxisAngle(
        new Vec3(0, 1, 0),
        Math.PI / 2
      );
    } else {
      console.error("Invalid directionto look at");
    }
  }
  snap(): void {
    this.block.body.position.x = Math.round(this.block.body.position.x);
    // this.block.body.position.y = Math.round(this.block.body.position.y);
    this.block.body.position.z = Math.round(this.block.body.position.z);
  }
  isOnGround(): boolean {
    // either on ground or the jump peak
    return this.block.body.velocity.almostZero(0.01);
  }
}
