import { MAX_COLS, MAX_ROWS, Player, type GameState, type PlayingPlayer } from './state.js';

export type MoveResult = 'continue' | 'won' | 'draw';

export const playMove = (state: GameState, column: number): MoveResult => {
    if (
        !Number.isInteger(column) ||
        column < 0 ||
        column >= MAX_COLS ||
        state.winner !== null ||
        state.isDraw
    ) {
        throw new Error("The parameters for playMove must not be empty!")
    }

    const row = findOpenRow(state, column);
    if (row === -1) {
        throw new Error("No more empty rows")
    }

    const player = state.currentPlayer;
    state.board[row][column] = player;
    state.moves.push({ player, column, row });

    if (hasFourInARow(state.board, row, column, player)) {
        state.winner = player;
        return 'won';
    }

    if (state.board.every(boardRow => boardRow.every(cell => cell !== Player.Empty))) {
        state.isDraw = true;
        return 'draw';
    }

    state.currentPlayer = player === Player.Red ? Player.Blue : Player.Red;
    return 'continue';
}

const findOpenRow = (state: GameState, column: number): number => {
    for (let row = MAX_ROWS - 1; row >= 0; row--) {
        if (state.board[row][column] === Player.Empty) {
            return row;
        }
    }

    return -1;
}

const hasFourInARow = (
    board: GameState['board'],
    row: number,
    column: number,
    player: PlayingPlayer
): boolean => {
    const directions: ReadonlyArray<readonly [number, number]> = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];

    return directions.some(([rowStep, columnStep]) => {
        const count = 1
            + countInDirection(board, row, column, rowStep, columnStep, player)
            + countInDirection(board, row, column, -rowStep, -columnStep, player);
        return count >= 4;
    });
}

const countInDirection = (
    board: GameState['board'],
    row: number,
    column: number,
    rowStep: number,
    columnStep: number,
    player: PlayingPlayer
): number => {
    let count = 0;
    let currentRow = row + rowStep;
    let currentColumn = column + columnStep;

    while (
        currentRow >= 0 &&
        currentRow < MAX_ROWS &&
        currentColumn >= 0 &&
        currentColumn < MAX_COLS &&
        board[currentRow][currentColumn] === player
    ) {
        count++;
        currentRow += rowStep;
        currentColumn += columnStep;
    }

    return count;
}
