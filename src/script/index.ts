import { Game } from './Game';

(async () => {
  const juego = new Game();
  await juego.init();
})();
