import { Gameboard } from "./gameboard.js";

class Player {
  constructor(type = true) {
    this.gameboard = new Gameboard();

    if (type === true) {
      this.type = "real";
    } else if (type === false) {
      this.type = "computer";
      this.botClicked = [];
    } else {
      throw Error;
    }
  }
}

export { Player };
