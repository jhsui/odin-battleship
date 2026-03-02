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
      this.turnDiv.textContent = "Turn: Player";
    } else {
      this.playerBoard.style.pointerEvents = "auto";
      this.botBoard.style.pointerEvents = "none";
      this.turnDiv.textContent = "Turn: Bot";
    }
  }

  playerChess(div, i, player) {
    if (player.gameboard.receiveAttack([Math.floor(i / 10), i % 10])) {
      div.textContent = "💥";
      if (player.gameboard.sunkShips.length === 3) {
        this.gameIsOver(player.type);
        return;
      }
    } else if (
      player.gameboard.receiveAttack([Math.floor(i / 10), i % 10]) === false
    ) {
      div.textContent = "✅";
    }

    this.changeTurn(player);
  }

  // BOT has clicked which one of the player's gameboard
  botPlay(player) {
    if (player.type !== "computer") {
      throw Error;
    }

    function getRandomInt(min, max) {
      const minCeiled = Math.ceil(min);
      const maxFloored = Math.floor(max);
      return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
      // The maximum is exclusive and the minimum is inclusive
    }

    let index = getRandomInt(0, 100);

    while (player.botClicked.includes(index)) {
      index = getRandomInt(0, 100);
    }

    this.playerBoard.children[index].click();
    player.botClicked.push(index);
  }

  populateGameboard() {
    // TODO: add gameboard based on player type (player/bot)
    for (let i = 0; i < 100; i++) {
      const div1 = document.createElement("div");
      div1.textContent = i;
      div1.addEventListener(
        "click",
        () => {
          // player's gameboard is clicked by BOT
          this.playerChess(div1, i, this.player1);
          // --delete
          console.log("Bot clicked " + i);
        },
        { once: true },
      );

      // div2 is for player
      const div2 = document.createElement("div");
      div2.textContent = i;
      div2.addEventListener(
        "click",
        () => {
          this.playerChess(div2, i, this.player2);
          this.botPlay(this.player2);
        },
        { once: true },
      );

      this.playerBoard.appendChild(div1);
      this.botBoard.appendChild(div2);
    }
  }

  start() {
    this.populateGameboard();

    // make the submit button work for player
    this.player1.playerPlaceShip();

    // const helperFunction = function (botBoard) {
    //   function getRandomInt(min, max) {
    //     const minCeiled = Math.ceil(min);
    //     const maxFloored = Math.floor(max);
    //     return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
    //     // The maximum is exclusive and the minimum is inclusive
    //   }

    //   let index = getRandomInt(0, 100);
    //   const clicked = [];
    //   while (clicked.includes(index)) {
    //     index = getRandomInt(0, 100);
    //   }

    //   botBoard.children[index].click();
    // };

    // for (let i = 0; i < 300; i++) {
    //   // helperFunction(this.botBoard);
    // }
  }
}

const g = new Game();
g.start();
