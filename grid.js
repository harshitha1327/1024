const r = require("raylib");

const drawGrid = (grid) => {
    for (let row = 0; row <= grid.rows; row++) {
        const x = grid.startX;
        const y =
            row * ((grid.thickness + grid.width) / grid.rows) + grid.startY;
        r.DrawRectangle(x, y, grid.width, grid.thickness, grid.color);
    }

    for (let col = 0; col <= grid.cols; col++) {
        const x =
            col * ((grid.thickness + grid.height) / grid.cols) + grid.startX;
        const y = grid.startY;
        r.DrawRectangle(x, y, grid.thickness, grid.width, grid.color);
    }
};

function drawCells(grid) {
    for (let row = 0; row < grid.rows; row++) {
        for (let col = 0; col < grid.cols; col++) {
            const currentCellValue = grid.cells.cellContents[row][col];
            if (currentCellValue !== 0) {
                const cell = getCell(grid, row, col);
                r.DrawRectangleRounded(
                    cell,
                    grid.cells.cellRoundness,
                    grid.cells.cellSectors,
                    grid.cells.colors[currentCellValue],
                );
                r.DrawText(
                    currentCellValue + "",
                    cell.x + cell.width / 3,
                    cell.y + cell.height / 3,
                    30,
                    r.BLACK,
                );
            }
        }
    }
}

const getCell = (grid, row, col) => {
    const thickness = grid.thickness;
    const width = (grid.width - grid.cols * thickness) / grid.cols;
    const height = (grid.height - grid.rows * thickness) / grid.rows;

    return {
        x: grid.startY + row * (height + thickness) + thickness,
        y: grid.startX + col * (width + thickness) + thickness,
        width,
        height,
    };
};

module.exports = {
    drawGrid,
    drawCells,
};
