import { sum } from "../src/calculator.js";

test("adds 2 + 3 to equal 5", () => {
    expect(sum(2, 3)).toBe(5);
});

test("adds 10 + 20 to equal 30", () => {
    expect(sum(10, 20)).toBe(30);
});
