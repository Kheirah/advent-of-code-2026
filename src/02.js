export function partOne(input) {
	const waypoints = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };
	const WP_SIZE = Object.entries(waypoints).length;
	const positions = input.split("").map((color) => waypoints[color]);
	const distances = [];

	for (let i = 0; i < positions.length; i++) {
		const position = positions[i];

		if (i === 0) {
			distances.push(position || WP_SIZE);
			continue;
		}

		const traveledDistance = position - positions[i - 1] || WP_SIZE;

		if (traveledDistance === WP_SIZE) {
			distances.push(WP_SIZE);
			continue;
		}

		const distance = mod(traveledDistance, WP_SIZE);
		distances.push(distance);
	}

	const traveled = distances.reduce((acc, curr) => acc + curr, 0);
	return traveled;

	function mod(n, m) {
		return ((n % m) + m) % m;
	}
}

export function partTwo(input) {
	const waypoints = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };
	const WP_SIZE = Object.entries(waypoints).length;
	const positions = input.split("").map((color) => waypoints[color]);
	const sorted = positions.sort((a, b) => {
		if (a === 0 || b === 0) {
			return a - b;
		}
		return b - a;
	});
	const distances = [];

	for (let i = 0; i < sorted.length; i++) {
		const position = sorted[i];

		if (i === 0) {
			distances.push(position || WP_SIZE);
			continue;
		}

		const traveledDistance = position - sorted[i - 1] || WP_SIZE;

		if (traveledDistance === WP_SIZE) {
			distances.push(WP_SIZE);
			continue;
		}

		const distance = mod(traveledDistance, WP_SIZE);
		distances.push(distance);
	}

	const traveled = distances.reduce((acc, curr) => acc + curr, 0);
	return traveled;

	function mod(n, m) {
		return ((n % m) + m) % m;
	}
}
