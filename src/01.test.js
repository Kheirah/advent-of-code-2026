import { expect, test } from "bun:test";
import { readExample } from "../scripts/aoc.js";
import { partOne, partTwo } from "./01.js";

// Replace undefined with the answers the puzzle gives for its example.
test("day 01 part one", () => {
	expect(partOne(readExample(1))).toBe(186276);
});

test("day 01 part two", () => {
	expect(partTwo(readExample(1))).toBe(193050);
});
