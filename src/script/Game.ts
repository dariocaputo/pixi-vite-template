import { Application } from 'pixi.js';

export class Game {
  public app: Application;

  constructor() {
    this.app = new Application();
  }

  public async init() {
    await this.app.init({
      width: 800,
      height: 600,
      backgroundColor: 0x000000,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });

    //Para poder usar la extensión PixiJS en Chrome
    (globalThis as any).__PIXI_APP__ = this.app;

    document.body.appendChild(this.app.canvas);

    this.startGameLoop();
  }

  private startGameLoop() {
    this.app.ticker.add((ticker) => this.gameLoop(ticker.deltaTime));
  }

  private gameLoop(_delta: number) {
    //override
  }
}
