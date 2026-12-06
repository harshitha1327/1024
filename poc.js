const moveRight = (numbers) => {
    for (let row = 0; row < numbers.length; row++) {
        for (let col = numbers[row].length; col > 0; col--) {
            if (numbers[row][col] === 0) {
                let colToBeChecked = 0;

                for (let c = col - 1; c >= 0; c--) {
                    if (numbers[row][c] !== 0) {
                        colToBeChecked = c;
                        break;
                    }
                }

                numbers[row][col] = numbers[row][colToBeChecked];
                numbers[row][colToBeChecked] = 0;

                if (colToBeChecked === 0) {
                    break;
                }
            }
        }
    }
    return numbers;
};

const mergeHorizontal = (numbers) => {
    for (let row = 0; row < numbers.length; row++) {
        for (let col = numbers[row].length; col > 0; col--) {
            if (numbers[row][col] === numbers[row][col - 1]) {
                numbers[row][col] += numbers[row][col - 1];
                numbers[row][col - 1] = 0;
            }
        }
    }
    return numbers;
};

console.log(
    moveRight(
        mergeHorizontal(
            moveRight([
                [4, 5, 2, 2],
                [3, 4, 2, 2],
                [4, 5, 5, 2],
                [3, 4, 0, 2],
            ]),
        ),
    ),
);

[
    [0, 4, 5, 4],
    [0, 3, 4, 4],
    [0, 4, 10, 2],
    [0, 3, 4, 2],
];
