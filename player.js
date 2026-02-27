import { Gameboard } from "./gameboard.js";

class Player {
  constructor(type = true) {
    if (type === true) {
      this.type = "real";
    } else if (type === false) {
      this.type = "computer";
      this.botClicked = [];
    } else {
      throw Error;
    }

    this.gameboard = new Gameboard(this.type);
  }

  // ?
  playerPlaceShip(ship, coorSta, coorEnd) {
    if (this.type !== "real") {
      throw Error;
    }
    this.gameboard.placeShip(ship, coorSta, coorEnd);
  }
}

export { Player };
