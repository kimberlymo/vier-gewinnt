import { playMove } from './game.js';
import { Player, createInitialGameState } from './state.js';

const boardElement = document.querySelector<HTMLElement>('.board');
const statusElement = document.querySelector<HTMLElement>('#game-status');
const newGameButton = document.querySelector<HTMLButtonElement>('#new-game');

if (!boardElement || !statusElement || !newGameButton) {
    throw new Error('Game view is missing a required element');
}

const boardView = boardElement;
const statusView = statusElement;
let gameState = createInitialGameState();

const showBoard = () => {
    const rows = gameState.board.map((row, rowIndex) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'row';
        rowElement.setAttribute('role', 'row');

        row.forEach((piece, columnIndex) => {
            const field = renderField(columnIndex, rowIndex, piece)
            rowElement.append(field);
        });

        return rowElement;
    });

    boardView.replaceChildren(...rows);
    showStatus();
}

const renderField = (columnIndex: number, rowIndex: number, piece: Player): HTMLButtonElement => {
    const field = document.createElement('button');
    field.className = 'field';
    field.type = 'button';
    field.setAttribute('role', 'gridcell');
    field.disabled = gameState.winner !== null
        || gameState.isDraw
        || gameState.board[0][columnIndex] !== Player.Empty;
    field.addEventListener('click', () => makeMove(columnIndex));

    const slot = document.createElement('span');
    slot.className = piece === Player.Red
        ? 'slot red'
        : piece === Player.Blue
            ? 'slot blue'
            : 'slot';
    field.append(slot);
    return field;
}

const makeMove = (column: number) => {
    playMove(gameState, column);
    showBoard();
}

const showStatus = () => {
    if (gameState.winner !== null) {
        statusView.textContent = `${getPlayerName(gameState.winner)} gewinnt!`;
    } else if (gameState.isDraw) {
        statusView.textContent = 'Unentschieden!';
    } else {
        statusView.textContent = `${getPlayerName(gameState.currentPlayer)} ist am Zug.`;
    }
}

const getPlayerName = (player: Player): string => {
    if (player === Player.Red) {
        return 'Rot';
    }
    if (player === Player.Blue) {
        return 'Blau';
    }
    return '';
}

newGameButton.addEventListener('click', () => {
    gameState = createInitialGameState();
    showBoard();
});

showBoard();
