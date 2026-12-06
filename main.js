const r = require("raylib");
const { drawGrid, drawCells } = require("./grid");
const { moveAndMerge } = require("./numbers");

const running = () => {
    return !r.WindowShouldClose();
};

const getRandomPosition = (rowEnd, colEnd) => {
    return {
        row: Math.floor(Math.random() * rowEnd),
        col: Math.floor(Math.random() * colEnd),
    };
};
const setup = () => {
    const width = 500;
    const height = 500;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, "1024");
    r.SetTargetFPS(50);

    const cellContents = [];

    for (let i = 0; i < 5; i++) {
        cellContents.push(Array(5).fill(0));
    }

    const { row: row1, col: col1 } = getRandomPosition(5, 5);
    const { row: row2, col: col2 } = getRandomPosition(5, 5);

    // cellContents[row1][col1] = 2;
    // cellContents[row2][col2] = 4;
    cellContents[0][0] = 2;
    cellContents[0][1] = 2;
    cellContents[0][2] = 2;
    cellContents[0][3] = 4;
    cellContents[0][4] = 2;
    cellContents[1][0] = 2;
    cellContents[1][1] = 2;
    cellContents[1][2] = 4;
    cellContents[1][3] = 2;
    cellContents[1][4] = 2;
    cellContents[2][0] = 2;
    cellContents[2][1] = 4;
    cellContents[2][2] = 8;
    cellContents[2][3] = 16;
    cellContents[2][4] = 32;
    cellContents[3][0] = 2;
    cellContents[3][1] = 2;
    cellContents[3][2] = 2;
    cellContents[3][3] = 2;
    cellContents[3][4] = 32;
    cellContents[4][0] = 2;
    cellContents[4][1] = 2;
    cellContents[4][2] = 128;
    cellContents[4][3] = 2;
    cellContents[4][4] = 2;

    const grid = {
        rows: 5,
        cols: 5,
        startX: 100,
        startY: 100,
        width: 300,
        height: 300,
        thickness: 1,
        color: r.GRAY,
        cells: {
            cellRoundness: 0.4,
            cellSectors: 20,
            cellContents,
            colors: {
                2: { r: 239, g: 71, b: 111, a: 150 },
                4: { r: 255, g: 209, b: 102, a: 150 },
                8: { r: 6, g: 214, b: 160, a: 150 },
                16: { r: 17, g: 138, b: 178, a: 150 },
                32: { r: 7, g: 59, b: 76, a: 150 },
                64: { r: 212, g: 175, b: 55, a: 150 },
                128: { r: 50, g: 135, b: 150, a: 150 },
                256: { r: 45, g: 55, b: 80, a: 150 },
                512: { r: 131, g: 56, b: 136, a: 150 },
                1024: { r: 230, g: 110, b: 60, a: 150 },
            },
            totalCells: 25,
            cellMissed: 0,
        },
    };

    return { window: { width, height }, grid, gameState: true };
};

function getNewContent(cellContents) {
    const { row, col } = getRandomPosition(5, 5);

    if (cellContents[row][col] === 0) {
        cellContents[row][col] = Math.random() < 0.9 ? 2 : 4;
    } else {
        getNewContent(cellContents);
    }

    return cellContents;
}

const update = (world) => {
    const grid = world.grid;

    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        grid.cells.cellContents = getNewContent(
            moveAndMerge(grid.cells.cellContents, "down"),
        );
    }
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        grid.cells.cellContents = getNewContent(
            moveAndMerge(grid.cells.cellContents, "up"),
        );
    }
    if (r.IsKeyPressed(r.KEY_UP)) {
        grid.cells.cellContents = getNewContent(
            moveAndMerge(grid.cells.cellContents, "left"),
        );
    }
    if (r.IsKeyPressed(r.KEY_DOWN)) {
        grid.cells.cellContents = getNewContent(
            moveAndMerge(grid.cells.cellContents, "right"),
        );
    }

    if (grid.cells.cellContents === undefined) {
        world.gameState = false;
    }
};

const draw = ({ grid, gameState, window }) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    if (!gameState) {
        r.DrawText("GAME OVER", window.width / 2, window.height / 2, 30, r.RED);
    }

    drawGrid(grid);

    drawCells(grid);
    r.EndDrawing();
};

const teardown = () => {
    return r.CloseWindow();
};

const loop = (world) => {
    while (running()) {
        update(world);
        draw(world);
    }
};

const main = () => {
    const world = setup();
    loop(world);
    teardown();
};

main();
