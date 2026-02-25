import { Player } from "./player.js";

class Game {
  constructor() {
    this.play1 = new Player();
    this.play2 = new Player();
  }

  populateGameboard() {
    const playerBoard = document.getElementById("player");
    const botBoard = document.getElementById("bot");

    const turn = document.getElementById("turn");
    const resultDiv = document.getElementById("result");

    for (let i = 0; i < 100; i++) {
      const div1 = document.createElement("div");
      div1.textContent = i;
      div1.addEventListener(
        "click",
        () => {
          if (
            this.play1.gameboard.receiveAttack([Math.floor(i / 10), i % 10])
          ) {
            div1.textContent = "Boom!";
            if (this.play1.gameboard.sunkShips.length === 3) {
              console.log("Player 2 win!");
              resultDiv.textContent += " Player 2 win!";
              turn.textContent = "Game Over";
              playerBoard.style.pointerEvents = "none";
              botBoard.style.pointerEvents = "none";
              return;
            }
          } else if (
            this.play1.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) ===
            false
          ) {
            div1.textContent = "Missed";
          }

          playerBoard.style.pointerEvents = "none";
          botBoard.style.pointerEvents = "auto";
          turn.textContent = "Turn: Bot";
        },
        { once: true },
      );

      const div2 = document.createElement("div");
      div2.textContent = i;
      div2.addEventListener(
        "click",
        () => {
          if (
            this.play2.gameboard.receiveAttack([Math.floor(i / 10), i % 10])
          ) {
            div2.textContent = "Boom!";

            if (this.play2.gameboard.sunkShips.length === 3) {
              console.log("Player 1 win!");
              resultDiv.textContent += " Player 1 win!";

              turn.textContent = "Game Over";
              playerBoard.style.pointerEvents = "none";
              botBoard.style.pointerEvents = "none";
              return;
            }
          } else if (
            this.play2.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) ===
            false
          ) {
            div2.textContent = "Missed";
          }

          playerBoard.style.pointerEvents = "auto";
          botBoard.style.pointerEvents = "none";
          turn.textContent = "Turn: Player";
        },
        { once: true },
      );

      playerBoard.appendChild(div1);
      botBoard.appendChild(div2);
    }
  }
}

const g = new Game();
g.populateGameboard();
