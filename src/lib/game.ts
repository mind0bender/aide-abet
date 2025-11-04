import GamePhysics from "../helpers/cannon";
import GameScene from "../helpers/three";
import Block from "./block";
import type { BlockOptions } from "./block";

export default class Game {
  gameScene: GameScene = new GameScene(this);
  gamePhysics: GamePhysics = new GamePhysics();
  paused: boolean = true;

  private blocks: Block[] = [];

  init(): void {
    this.gameScene.init();
    this.gamePhysics.init();
  }

  spawnBlock(blockOptions: BlockOptions): Block {
    const block: Block = Block.createBlock(blockOptions);
    this.gameScene.addBlock(block);
    this.gamePhysics.addBlock(block);
    this.blocks.push(block);
    return block;
  }

  start(): void {
    this.paused = false;
    this.run();
  }
  pause(): void {
    this.paused = true;
  }

  getBlocks(): Block[] {
    return this.blocks;
  }

  run(): void {
    if (!this.paused) requestAnimationFrame(this.run);
    this.gameScene.render();
    this.gamePhysics.step();
  }
}
