import GamePhysics from "../helpers/cannon";
import GameController from "../helpers/control";
import GameScene from "../helpers/three";
import Block from "./block";
import type { BlockOptions } from "./block";
import Player from "./player";

export default class Game {
  private gameScene: GameScene = new GameScene(this);
  private gamePhysics: GamePhysics = new GamePhysics();
  private gameController: GameController = new GameController();

  private paused: boolean = true;

  private blocks: Block[] = [];
  private players: Player[] = [];

  constructor() {
    this.run = this.run.bind(this);
  }

  init(): void {
    this.gameScene.init();
    this.gamePhysics.init();
  }

  spawnBlock(blockOptions: BlockOptions): Block {
    const block: Block = new Block(blockOptions);
    this.gameScene.addBlock(block);
    this.gamePhysics.addBlock(block);
    this.blocks.push(block);
    return block;
  }

  spawnPlayer(blockOptions: BlockOptions): Player {
    const playerBlock: Block = this.spawnBlock({
      ...blockOptions,
      fixedRotation: true,
    });
    const player: Player = new Player(playerBlock);
    this.players.push(player);
    return player;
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

  private controlPlayers(): void {
    this.players.forEach((player: Player): void => {
      this.gameController.control(player);
    });
  }

  private run(): void {
    if (this.paused) return;
    requestAnimationFrame(this.run);

    this.controlPlayers();

    this.gameScene.render();
    this.gamePhysics.step();
  }
}
