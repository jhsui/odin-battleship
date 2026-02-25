import { Gameboard } from "./gameboard.js";

class Player {
  constructor(type = true) {
    this.gameboard = new Gameboard();

    if (type) {
      this.type = "real";
    } else {
      this.type = "computer";
    }
  }
}

export { Player };
