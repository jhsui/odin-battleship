import { Ship } from "./ship.js";

const shipSubmit = function (player) {
  if (player.type !== "real") {
    throw Error;
  }
  const shipSubmitter = document.getElementById("ship-submitter");

  // remove the past error message in report
  if (shipSubmitter.querySelector(".placement-error")) {
    shipSubmitter.querySelector(".placement-error").remove();
  }

  const shipType = document.getElementById("ship-type").value;

  // this X and Y are the coordinate on the gameboard
  const X = Number(document.getElementById("x-coordinate").value);
  const Y = Number(document.getElementById("y-coordinate").value);

  const heading = document.getElementById("heading").value;

  try {
    if (shipType === "" || X === "" || Y === "" || heading === "") {
      throw Error("❌ Ship parameter missing");
    }
  } catch (e) {
    player.gameboard.errorReporter(e);
  }

  let ship;
  if (shipType === "two") {
    ship = new Ship(2);
  } else if (shipType === "three") {
    ship = new Ship(3);
  } else {
    ship = new Ship(4);
  }

  const coorStart = [9 - Y, X];
  const coorEnd = [];

  let coorEndX;
  let coorEndY;

  if (heading === "north") {
    coorEndX = coorStart[1];
    coorEndY = coorStart[0] + (ship.length - 1);
  } else if (heading === "east") {
    coorEndX = coorStart[1] - (ship.length - 1);
    coorEndY = coorStart[0];
  } else if (heading === "south") {
    coorEndX = coorStart[1];
    coorEndY = coorStart[0] - (ship.length - 1);
  } else if (heading === "west") {
    coorEndX = coorStart[1] + (ship.length - 1);
    coorEndY = coorStart[0];
  }

  coorEnd.push(coorEndY);
  coorEnd.push(coorEndX);

  // check if placement is legit
  const isInvalid = coorEnd.some((c) => c < 0 || c > 9);

  try {
    if (isInvalid) {
      throw Error("❌ Invalid placement");
    }
  } catch (e) {
    player.gameboard.errorReporter(e);
  }

  // coorEnd.forEach((c) => {
  //   try {
  //     if (c < 0 || c > 9) {
  //       throw Error("Invalid placement!");
  //     }
  //   } catch (e) {
  //     console.log(e.message);

  //     const report = document.createElement("div");

  //     report.textContent = "❌Invalid placement!";
  //     report.style.color = "red";
  //     report.classList.add("placement-error");

  //     // shipSubmitter = document.getElementById("ship-submitter");
  //     shipSubmitter.appendChild(report);
  //     return;
  //   }
  // });

  console.log(coorStart);
  console.log(coorEnd);

  // disable duplicate ships
  // ❌ there is a potential problem is that I can't add same length ship in the future
  try {
    if (player.gameboard.ships.some((s) => s.length === ship.length)) {
      throw Error("❌ This ship has already been added");
    }
  } catch (e) {
    player.gameboard.errorReporter(e);
  }

  // disable duplicate placement -- valid in placeShip() of Gameboard

  player.gameboard.placeShip(ship, coorStart, coorEnd);
  player.gameboard.ships.push(ship);
};

export { shipSubmit };
