import { expect, test } from "bun:test";
import { readExample } from "../scripts/aoc.js";
import { partOne, partTwo } from "./02.js";

// Fill in the answers the puzzle gives for its example. A part without one is skipped.
const expected = { partOne: 16, partTwo: 32 };

test.skipIf(expected.partOne === undefined)("day 02 part one", async () => {
	expect(await partOne(readExample(2))).toBe(expected.partOne);
});

// Part two reads data/examples/02-2.txt if you paste something there, otherwise 02.txt.
test.skipIf(expected.partTwo === undefined)("day 02 part two", async () => {
	expect(await partTwo(readExample(2, 2))).toBe(expected.partTwo);
});
