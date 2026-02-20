import { Gameboard } from "./gameboard";

class Player {
  constructor(type) {
    this.gameboard = new Gameboard();

    this.type = type;
  }
}
