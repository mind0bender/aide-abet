import {
  AmbientLight,
  Color,
  DirectionalLight,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import type Block from "../../lib/block";
import type Game from "../../lib/game";

export default class GameScene {
  scene: Scene = new Scene();
  camera: PerspectiveCamera = new PerspectiveCamera(
    75,
    innerWidth / innerHeight,
    0.1,
    1000
  );
  renderer: WebGLRenderer = new WebGLRenderer({});
  controls: OrbitControls = new OrbitControls(
    this.camera,
    this.renderer.domElement
  );
  game: Game;
  constructor(game: Game) {
    this.game = game;

    // this.controls.

    window.addEventListener("resize", this.handleResize.bind(this));
  }
  private handleResize(): void {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
  }
  init(): void {
    this.initThree();
    this.initLights();
  }
  private initThree(): void {
    this.scene.background = new Color(0x87ceeb);
    this.camera.position.set(8, 8, 8);
    this.camera.lookAt(new Vector3(0, 4, 0));
    this.renderer.setSize(innerWidth, innerHeight);
    document.body.appendChild(this.renderer.domElement);
  }
  private initLights(): void {
    const sunLight: AmbientLight = new AmbientLight(0xffffff, 1);
    const keyLight: DirectionalLight = new DirectionalLight(0xffffff, 2);
    keyLight.position.set(5, 5, 3);
    this.scene.add(sunLight);
    this.scene.add(keyLight);
  }
  addBlock(block: Block): void {
    this.scene.add(block.mesh);
  }
  render(): void {
    for (const block of this.game.getBlocks()) {
      block.updateMeshToBody();
    }
    this.renderer.render(this.scene, this.camera);
  }
}
