import { playMove } from './game.js';
import { Player, createInitialGameState } from './state.js';
import { loadGameState, saveGameState, showRequestError } from './gameService.js';
import { loadGameStateFromLocalStorage, saveGameStateToLocalStorage } from './api/storageHandler.js';

const boardView = document.querySelector<HTMLElement>('.board');
const statusView = document.querySelector<HTMLElement>('#game-status');
const newGameButton = document.querySelector<HTMLButtonElement>('#new-game');
const loadGameButton = document.querySelector<HTMLButtonElement>('#load-game');
const saveGameButton = document.querySelector<HTMLButtonElement>('#save-game');
const loadGameStorageButton = document.querySelector<HTMLButtonElement>('#load-game-storage');
const saveGameStorageeButton = document.querySelector<HTMLButtonElement>('#save-game-storage');

if (!boardView || !statusView || !newGameButton || !loadGameButton || !saveGameButton || !loadGameStorageButton || !saveGameStorageeButton) {
    throw new Error('Could not find required DOM elements');
}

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
    const isPieceBlue = piece === Player.Blue ? 'slot blue' : 'slot';
    slot.className = piece === Player.Red ? 'slot red' : isPieceBlue;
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

loadGameButton.addEventListener('click', async () => {
    try {
        gameState = await loadGameState();
        showBoard();
    } catch (error) {
        showRequestError('Laden', statusView, error);
    }
});

saveGameButton.addEventListener('click', async () => {
    try {
        await saveGameState(gameState);
        statusView.textContent = 'Spiel gespeichert.';
    } catch (error) {
        showRequestError('Speichern', statusView, error);
    }
});

loadGameStorageButton.addEventListener('click', () => {
    try {
        gameState = loadGameStateFromLocalStorage();
        showBoard();
        statusView.textContent = 'Spiel aus Local Storage geladen.';
    } catch (error) {
        showRequestError('Laden aus Local Storage', statusView, error);
    }
});

saveGameStorageeButton.addEventListener('click', () => {
    try {
        saveGameStateToLocalStorage(gameState);
        statusView.textContent = 'Spiel in Local Storage gespeichert.';
    } catch (error) {
        showRequestError('Speichern in Local Storage', statusView, error);
    }
});

showBoard();
