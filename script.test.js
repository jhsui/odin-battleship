import { Ship } from "./script";

test("New Ship properties", () => {
  const s = new Ship(4);

  expect(s.length).toBe(4);
  expect(s.sunk).toBeFalsy();
  expect(s.hitTimes).toBe(0);
});
