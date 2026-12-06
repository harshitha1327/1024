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

const mergeVertical = (numbers) => {
    for (let col = 0; col < numbers.length; col++) {
        for (let row = 0; row < numbers.length - 1; row++) {
            if (numbers[row][col] === numbers[row + 1][col]) {
                numbers[row][col] += numbers[row + 1][col];
                numbers[row + 1][col] = 0;
            }
        }
    }
    return numbers;
};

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

const moveLeft = (numbers) => {
    for (let row = 0; row < numbers.length; row++) {
        for (let col = 0; col < numbers[row].length - 1; col++) {
            if (numbers[row][col] === 0) {
                let colToBeChecked = 0;

                for (let c = col + 1; c < numbers[row].length; c++) {
                    if (numbers[row][c] !== 0) {
                        colToBeChecked = c;
                        break;
                    }
                }

                if (!colToBeChecked) break;
                numbers[row][col] = numbers[row][colToBeChecked];
                numbers[row][colToBeChecked] = 0;

                if (colToBeChecked === numbers[row].length) {
                    break;
                }
            }
        }
    }
    return numbers;
};

const moveDown = (numbers) => {
    for (let col = 0; col < numbers.length; col++) {
        for (let row = numbers.length - 1; row > 0; row--) {
            if (numbers[row][col] === 0) {
                let rowToBeChecked = 0;

                for (let r = row - 1; r >= 0; r--) {
                    if (numbers[r][col] !== 0) {
                        rowToBeChecked = r;
                        break;
                    }
                }

                numbers[row][col] = numbers[rowToBeChecked][col];
                numbers[rowToBeChecked][col] = 0;

                if (rowToBeChecked === 0) {
                    break;
                }
            }
        }
    }
    return numbers;
};

const moveUp = (numbers) => {
    for (let col = 0; col < numbers.length; col++) {
        for (let row = 0; row < numbers.length - 1; row++) {
            if (numbers[row][col] === 0) {
                let rowToBeChecked = 0;

                for (let r = row + 1; r < numbers.length; r++) {
                    if (numbers[r][col] !== 0) {
                        rowToBeChecked = r;
                        break;
                    }
                }

                if (!rowToBeChecked) break;

                numbers[row][col] = numbers[rowToBeChecked][col];
                numbers[rowToBeChecked][col] = 0;

                if (rowToBeChecked === numbers.length - 1) {
                    break;
                }
            }
        }
    }
    return numbers;
};

const moveAndMerge = (cellContents, direction) => {
    switch (direction) {
        case "right":
            return moveRight(mergeHorizontal(moveRight(cellContents)));
        case "left":
            return moveLeft(mergeHorizontal(moveLeft(cellContents)));
        case "up":
            return moveUp(mergeVertical(moveUp(cellContents)));
        case "down":
            return moveDown(mergeVertical(moveDown(cellContents)));
    }
};

module.exports = {
    moveAndMerge,
    moveRight,
    mergeHorizontal,
};
