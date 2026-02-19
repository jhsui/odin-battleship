import { Ship } from "./script";

test("New Ship properties", () => {
  const s = new Ship(4);

  expect(s.length).toBe(4);
  expect(s.sunk).toBeFalsy();
  expect(s.hitTimes).toBe(0);
});

test("Test hit() function", () => {
  const s = new Ship(4);

  s.hit();
  s.hit();
  expect(s.hitTimes).toBe(2);
});

test("Test isSunk() function", () => {
  const s = new Ship(4);

  s.hit();
  s.hit();
  s.hit();
  s.hit();

  //   console.log(s.hitTimes);
  // Tests affect each other.
  expect(s.isSunk()).toBeTruthy();
});
