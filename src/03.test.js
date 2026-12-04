import { expect, test } from "bun:test";
import { readExample } from "../scripts/aoc.js";
import { partOne, partTwo } from "./03.js";

// Fill in the answers the puzzle gives for its example. A part without one is skipped.
const expected = { partOne: 30, partTwo: undefined };

test.skipIf(expected.partOne === undefined)("day 03 part one", async () => {
	expect(await partOne(readExample(3))).toBe(expected.partOne);
});

// Part two reads data/examples/03-2.txt if you paste something there, otherwise 03.txt.
test.skipIf(expected.partTwo === undefined)("day 03 part two", async () => {
	expect(await partTwo(readExample(3, 2))).toBe(expected.partTwo);
});
