import { error } from "node:console";

export class Gameboard {
  constructor() {
    const gameboard = [];
    for (let i = 0; i < 10; i++) {
      const row = [];
      for (let j = 0; j < 10; j++) {
        row.push(null);
      }
      gameboard.push(row);
    }

    this.gameboard = gameboard;

    this.missedShot = [];
  }

  placeShip(ship, coorStart, coorEnd) {
    if (coorStart[0] === coorEnd[0]) {
      for (let i = coorStart[1]; i <= coorEnd[1]; i++) {
        this.gameboard[coorStart[0]][i] = ship;
      }
    } else if (coorStart[1] === coorEnd[1]) {
      for (let i = coorStart[0]; i <= coorEnd[0]; i++) {
        this.gameboard[i][coorStart[1]] = ship;
      }
    } else {
      throw Error;
    }
  }

  receiveAttack(coorShot) {
    if (this.gameboard[coorShot[0]][coorShot[1]] instanceof Ship) {
      this.gameboard[coorShot[0]][coorShot[1]].hit();
    } else if (this.gameboard[coorShot[0]][coorShot[1]] === null) {
      //missed shot
      this.missedShot.push[coorShot];
    } else {
      throw Error;
    }
  }

  // Record if all ships are sunk?
}
