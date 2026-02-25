import { Player } from "./player.js";

class Game {
  constructor() {
    this.player1 = new Player();
    this.player2 = new Player();

    this.playerBoard = document.getElementById("player");
    this.botBoard = document.getElementById("bot");

    this.turn = document.getElementById("turn");
    this.resultDiv = document.getElementById("result");
  }

  gameIsOver(type) {
    if (type === "player") {
      console.log("Player win!");
      resultDiv.textContent += " Player win!";
    } else if (type === "computer") {
      console.log("Computer win!");
      resultDiv.textContent += " Computer win!";
    }

    this.turn.textContent = "Game Over";
    this.playerBoard.style.pointerEvents = "none";
    this.botBoard.style.pointerEvents = "none";
  }

  changgTurn() {}

  playerChess(div, i) {
    if (this.player1.gameboard.receiveAttack([Math.floor(i / 10), i % 10])) {
      div.textContent = "Boom!";
      if (this.player1.gameboard.sunkShips.length === 3) {
        console.log("Player 2 win!");
        this.resultDiv.textContent += " Player 2 win!";
        this.turn.textContent = "Game Over";
        this.playerBoard.style.pointerEvents = "none";
        this.botBoard.style.pointerEvents = "none";
        return;
      }
    } else if (
      this.player1.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) ===
      false
    ) {
      div.textContent = "Missed";
    }

    this.playerBoard.style.pointerEvents = "none";
    this.botBoard.style.pointerEvents = "auto";
    this.turn.textContent = "Turn: Bot";
  }

  playerOneChess(div1, i) {
    if (this.player1.gameboard.receiveAttack([Math.floor(i / 10), i % 10])) {
      div1.textContent = "Boom!";
      if (this.player1.gameboard.sunkShips.length === 3) {
        console.log("Player 2 win!");
        this.resultDiv.textContent += " Player 2 win!";
        this.turn.textContent = "Game Over";
        this.playerBoard.style.pointerEvents = "none";
        this.botBoard.style.pointerEvents = "none";
        return;
      }
    } else if (
      this.player1.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) ===
      false
    ) {
      div1.textContent = "Missed";
    }

    this.playerBoard.style.pointerEvents = "none";
    this.botBoard.style.pointerEvents = "auto";
    this.turn.textContent = "Turn: Bot";
  }

  playerTwoChess(div2, i) {
    if (this.player2.gameboard.receiveAttack([Math.floor(i / 10), i % 10])) {
      div2.textContent = "Boom!";

      if (this.player2.gameboard.sunkShips.length === 3) {
        console.log("Player 1 win!");
        this.resultDiv.textContent += " Player 1 win!";

        this.turn.textContent = "Game Over";
        this.playerBoard.style.pointerEvents = "none";
        this.botBoard.style.pointerEvents = "none";
        return;
      }
    } else if (
      this.player2.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) ===
      false
    ) {
      div2.textContent = "Missed";
    }

    this.playerBoard.style.pointerEvents = "auto";
    this.botBoard.style.pointerEvents = "none";
    this.turn.textContent = "Turn: Player";
  }

  populateGameboard() {
    for (let i = 0; i < 100; i++) {
      const div1 = document.createElement("div");
      div1.textContent = i;
      div1.addEventListener("click", () => this.playerOneChess(div1, i), {
        once: true,
      });

      const div2 = document.createElement("div");
      div2.textContent = i;
      div2.addEventListener("click", () => this.playerTwoChess(div2, i), {
        once: true,
      });

      this.playerBoard.appendChild(div1);
      this.botBoard.appendChild(div2);
    }

    // You are going to implement a system for allowing players to place their ships later.

    // make the ‘computer’ players capable of making random plays

    // Finish it up by implementing a system that allows players to place their ships.
  }
}

const g = new Game();
g.populateGameboard();
