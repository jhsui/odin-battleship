import { Player } from "./player.js";

class Game {
  constructor() {
    this.player1 = new Player();
    this.player2 = new Player(false);

    this.playerBoard = document.getElementById("player");
    this.botBoard = document.getElementById("bot");

    this.turnDiv = document.getElementById("turn");
    this.resultDiv = document.getElementById("result");
  }

  gameIsOver(type) {
    if (type === "computer") {
      console.log("Player win!");
      this.resultDiv.textContent += " Player win!";
    } else if (type === "real") {
      console.log("Computer win!");
      this.resultDiv.textContent += " Computer win!";
    }

    this.turnDiv.textContent = "Game Over";
    this.playerBoard.style.pointerEvents = "none";
    this.botBoard.style.pointerEvents = "none";
  }

  changeTurn(player) {
    if (player.type === "real") {
      this.playerBoard.style.pointerEvents = "none";
      this.botBoard.style.pointerEvents = "auto";
      this.turnDiv.textContent = "Turn: Bot";
    } else {
      this.playerBoard.style.pointerEvents = "auto";
      this.botBoard.style.pointerEvents = "none";
      this.turnDiv.textContent = "Turn: Player";
    }
  }

  playerChess(div, i, player) {
    if (player.gameboard.receiveAttack([Math.floor(i / 10), i % 10])) {
      div.textContent = "Boom!";
      if (player.gameboard.sunkShips.length === 3) {
        this.gameIsOver(player.type);
        return;
      }
    } else if (
      player.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) === false
    ) {
      div.textContent = "Missed";
    }

    this.changeTurn(player);
  }

  populateGameboard() {
    for (let i = 0; i < 100; i++) {
      const div1 = document.createElement("div");
      div1.textContent = i;
      div1.addEventListener(
        "click",
        () => this.playerChess(div1, i, this.player1),
        { once: true },
      );

      const div2 = document.createElement("div");
      div2.textContent = i;
      div2.addEventListener(
        "click",
        () => this.playerChess(div2, i, this.player2),
        { once: true },
      );

      this.playerBoard.appendChild(div1);
      this.botBoard.appendChild(div2);
    }
  }

  // make the ‘computer’ players capable of making random plays

  // Finish it up by implementing a system that allows players to place their ships.
}

const g = new Game();
g.populateGameboard();
