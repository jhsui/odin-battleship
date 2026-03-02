import { Gameboard } from "./gameboard.js";
import { shipSubmit } from "./ship-submit.js";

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

  playerPlaceShip() {
    if (this.type !== "real") {
      throw Error;
    }

    const shipSubmitter = document.getElementById("ship-submitter-button");

    shipSubmitter.addEventListener("click", () => {
      shipSubmit(this);
    });
  }

  playerClearShip() {}

  playerStartGame() {}
}

export { Player };
