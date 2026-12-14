import { MAX_COLS, MAX_ROWS, Player, type GameState } from './state.js';
import { CONNECT4_API_KEY, CONNECT4_DATA_KEY } from './api/apiConfig.js';

const dataUrl = `/api/data/${CONNECT4_DATA_KEY}?api-key=${encodeURIComponent(CONNECT4_API_KEY)}`;

const isGameState = (value: unknown): value is GameState => {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const candidate = value as Partial<GameState>;
    return Array.isArray(candidate.board)
        && candidate.board.length === MAX_ROWS
        && candidate.board.every(row =>
            Array.isArray(row)
            && row.length === MAX_COLS
            && row.every(cell => Object.values(Player).includes(cell))
        )
        && (candidate.currentPlayer === Player.Red || candidate.currentPlayer === Player.Blue)
        && (candidate.winner === null || candidate.winner === Player.Red || candidate.winner === Player.Blue)
        && typeof candidate.isDraw === 'boolean'
        && Array.isArray(candidate.moves)
        && candidate.moves.every(move =>
            move !== null
            && (move.player === Player.Red || move.player === Player.Blue)
            && Number.isInteger(move.column)
            && move.column >= 0
            && move.column < MAX_COLS
        );
}

const ensureSuccessfulResponse = async (response: Response) => {
    if (response.ok) {
        return;
    }

    let detail = '';
    try {
        const body: unknown = await response.json();
        if (typeof body === 'object' && body !== null && 'error' in body && typeof body.error === 'string') {
            detail = `: ${body.error}`;
        }
    } catch {
        // The server may return a non-JSON error body.
    }

    throw new Error(`Serverantwort ${response.status}${detail}`);
}

export const loadGameState = async (): Promise<GameState> => {
    const response = await fetch(dataUrl);
    await ensureSuccessfulResponse(response);

    const loadedState: unknown = await response.json();
    if (!isGameState(loadedState)) {
        throw new Error('Der gespeicherte Spielzustand ist ungültig');
    }

    return loadedState;
}

export const saveGameState = async (gameState: GameState): Promise<void> => {
    const response = await fetch(dataUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameState)
    });
    await ensureSuccessfulResponse(response);
}
