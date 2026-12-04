export function partOne(input) {
	const grid = input.split("\n");
	let squares = 0;

	for (let i = 0; i < grid.length - 1; i++) {
		for (let j = 0; j < grid[i].length - 1; j++) {
			if (grid[i][j] !== "#") {
				continue;
			}
			const sq = getSquares(i, j);
			squares += sq;
		}
	}

	return squares;

	function getSquares(i, j) {
		const row = i;
		const col = j;
		let count = 0;

		while (i < grid.length - 1 && j < grid[i].length - 1) {
			if (grid[i + 1][j + 1] !== "#") {
				i++;
				j++;
				continue;
			}
			// 0,1 + 1,2 + 0,2 + 1,1
			// 1,2 + 2,3 + 0,3 + 2,1
			if (grid[row][j + 1] === "#" && grid[i + 1][col] === "#") {
				count++;
			}

			i++;
			j++;
		}
		return count;
	}
}

export function partTwo(input) {
	return undefined;
}
