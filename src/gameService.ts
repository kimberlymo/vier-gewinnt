import { MAX_COLS, MAX_ROWS, Player, type GameState, type Move } from './state.js';
import { CONNECT4_API_KEY, CONNECT4_DATA_KEY } from './api/apiConfig.js';

const dataUrl = `/api/data/${CONNECT4_DATA_KEY}?api-key=${encodeURIComponent(CONNECT4_API_KEY)}`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null;

const isPlayingPlayer = (value: unknown): value is Player.Red | Player.Blue =>
    value === Player.Red || value === Player.Blue;

const isMove = (value: unknown): value is Move => {
    if (!isRecord(value) || !isPlayingPlayer(value.player)) {
        return false;
    }

    return typeof value.column === 'number'
        && Number.isInteger(value.column)
        && value.column >= 0
        && value.column < MAX_COLS;
};

const isBoard = (value: unknown): boolean =>
    Array.isArray(value)
    && value.length === MAX_ROWS
    && value.every(row =>
        Array.isArray(row)
        && row.length === MAX_COLS
        && row.every(cell =>
            cell === Player.Empty
            || cell === Player.Red
            || cell === Player.Blue
        )
    );

const isGameState = (value: unknown): value is GameState => {
    if (!isRecord(value)) {
        return false;
    }

    return isBoard(value.board)
        && isPlayingPlayer(value.currentPlayer)
        && (value.winner === null || isPlayingPlayer(value.winner))
        && typeof value.isDraw === 'boolean'
        && Array.isArray(value.moves)
        && value.moves.every(isMove);
};

const ensureSuccessfulResponse = async (response: Response): Promise<void> => {
    if (response.ok) {
        return;
    }

    let detail = '';

    try {
        const body: unknown = await response.json();
        if (isRecord(body) && typeof body.error === 'string') {
            detail = `: ${body.error}`;
        }
    } catch {
        // The server may return a non-JSON error body.
    }

    throw new Error(`Serverantwort ${response.status}${detail}`);
};

export const loadGameState = async (): Promise<GameState> => {
    const response = await fetch(dataUrl);
    await ensureSuccessfulResponse(response);

    const loadedState: unknown = await response.json();
    if (!isGameState(loadedState)) {
        throw new Error('Der gespeicherte Spielzustand ist ungültig');
    }

    return loadedState;
};

export const saveGameState = async (gameState: GameState): Promise<void> => {
    const response = await fetch(dataUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameState)
    });

    await ensureSuccessfulResponse(response);
};
