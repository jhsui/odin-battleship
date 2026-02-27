import { Ship } from "./ship.js";

const shipSubmit = function (player) {
  if (player.type !== "real") {
    throw Error;
  }

  const shipType = document.getElementById("ship-type").value;

  // this X and Y are the coordinate on the gameboard
  const X = document.getElementById("x-coordinate").value;
  const Y = document.getElementById("y-coordinate").value;

  const heading = document.getElementById("heading").value;

  try {
    if (shipType === "" || X === "" || Y === "" || heading === "") {
      throw Error("Ship parameter missing!");
    }
  } catch (e) {
    console.log(e.message);

    const report = document.createElement("div");
    report.textContent = "Ship parameter missing!";
    report.style.color = "red";

    const shipSubmitter = document.getElementById("ship-submitter");
    shipSubmitter.appendChild(report);
    return;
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
    coorEndX = X;
    coorEndY = Y - ship.length + 1;
  } else if (heading === "east") {
    coorEndX = X - ship.length + 1;
    coorEndY = Y;
  } else if (heading === "south") {
    coorEndX = X;
    coorEndY = Y + ship.length - 1;
  } else if (heading === "west") {
    coorEndX = X + ship.length - 1;
    coorEndY = Y;
  }

  coorEnd.push(9 - coorEndY);
  coorEnd.push(coorEndX);

  // TODO: check if placement is legit
  coorEnd.forEach((c) => {
    try {
      if (c < 0 || c > 9) {
        throw Error("Invalid placement!");
      }
    } catch (e) {
      console.log(e.message);

      const report = document.createElement("div");
      report.textContent = "Invalid placement!";
      report.style.color = "red";

      const shipSubmitter = document.getElementById("ship-submitter");
      shipSubmitter.appendChild(report);
      return;
    }
  });

  // create a new gameboard without populate it!?
  // clear gameboard first!?
  player.gameboard.placeShip(ship, coorStart, coorEnd);

  // TODO: check if all three ships are placed
};

export { shipSubmit };
