class Ship {
  constructor(length) {
    this.length = length;

    this.hitTimes = 0;
    this.sunk = false;
  }

  hit() {
    if (this.isSunk()) {
      return;
    }
    this.hitTimes++;
  }

  isSunk() {
    if (this.length === this.hitTimes) {
      this.sunk = true;
    }
    return this.sunk;
  }
}

export { Ship };
