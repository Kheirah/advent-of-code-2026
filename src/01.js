export function partOne(input) {
	const ids = input.split("\n").map((str) => Number(str));
	const table = {};

	for (const id of ids) {
		if (table[id] === undefined) {
			table[id] = 1;
		} else {
			table[id]++;
		}
	}

	const frequencies = [];

	for (const [id, freq] of Object.entries(table)) {
		frequencies.push({ freq, id });
	}

	const sorted = frequencies
		.slice()
		.sort((a, b) => Number(b.freq) - Number(a.freq));
	const highestFreq = sorted.slice(0, 3);
	const multiplied = highestFreq.reduce((acc, curr) => acc * curr.id, 1);
	return multiplied;
}

export function partTwo(input) {
	const ids = input.split("\n").map((str) => Number(str));
	const table = {};

	for (const id of ids) {
		if (table[id] === undefined) {
			table[id] = 1;
		} else {
			table[id]++;
		}
	}

	const frequencies = [];

	for (const [id, freq] of Object.entries(table)) {
		frequencies.push({ freq, id });
	}

	const sorted = frequencies
		.slice()
		.sort((a, b) => Number(a.freq) - Number(b.freq));
	const highestFreq = sorted.slice(0, 3);
	const multiplied = highestFreq.reduce((acc, curr) => acc * curr.id, 1);
	return multiplied;
}
