import { Ship } from "./ship.js";

class Gameboard {
  constructor(type) {
    const gameboard = [];
    for (let i = 0; i < 10; i++) {
      const row = [];
      for (let j = 0; j < 10; j++) {
        row.push(null);
      }
      gameboard.push(row);
    }

    this.gameboard = gameboard;

    this.ships = [];
    if (type === "computer") {
      this.botPlaceShip();
    }

    this.sunkShips = [];
  }

  botPlaceShip() {
    const ship2 = new Ship(2);
    const ship3 = new Ship(3);
    const ship4 = new Ship(4);

    this.ships.push(ship2);
    this.ships.push(ship3);
    this.ships.push(ship4);

    // we can create random coordinates for bot here
    this.placeShip(ship2, [0, 0], [0, 1]);
    this.placeShip(ship3, [1, 0], [1, 2]);
    this.placeShip(ship4, [2, 0], [2, 3]);
  }

  errorReporter(e) {
    const shipSubmitter = document.getElementById("ship-submitter");

    console.log(e.message);

    const report = document.createElement("div");

    report.textContent = e.message;
    report.style.color = "red";
    report.classList.add("placement-error");

    shipSubmitter.appendChild(report);
    return;
  }

  // what is this coorStart and coorEnd?
  // the first is Y (but from top to bottom), the second is X
  placeShip(ship, coorStart, coorEnd) {
    if (coorStart[0] === coorEnd[0]) {
      for (let i = coorStart[1]; i <= coorEnd[1]; i++) {
        try {
          if (this.gameboard[coorStart[0]][i] !== null) {
            throw Error;
          }
        } catch (e) {
          errorReporter(e);
        }

        this.gameboard[coorStart[0]][i] = ship;
      }
    } else if (coorStart[1] === coorEnd[1]) {
      for (let i = coorStart[0]; i <= coorEnd[0]; i++) {
        try {
          if (this.gameboard[i][coorStart[1]]) {
            throw Error;
          }
        } catch (e) {
          errorReporter(e);
        }

        this.gameboard[i][coorStart[1]] = ship;
      }
    } else {
      throw Error;
    }
  }

  receiveAttack(coorShot) {
    if (this.gameboard[coorShot[0]][coorShot[1]] instanceof Ship) {
      this.gameboard[coorShot[0]][coorShot[1]].hit();

      if (this.gameboard[coorShot[0]][coorShot[1]].isSunk()) {
        this.sunkShips.push(this.gameboard[coorShot[0]][coorShot[1]]);
      }
      return true;
    } else if (this.gameboard[coorShot[0]][coorShot[1]] === null) {
      return false;
    } else {
      throw Error;
    }
  }

  checkAllSunk() {
    return this.ships.every((s) => s.isSunk());
  }
}

export { Gameboard };
