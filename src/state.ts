export const MAX_ROWS = 6;
export const MAX_COLS = 7;

export enum Player {
    Red = 'r',
    Blue = 'b',
    Empty = ''
}

export type PlayingPlayer = Player.Red | Player.Blue;

export interface Move {
    player: PlayingPlayer;
    column: number;
    row: number;
}

export interface GameState {
    board: Player[][];
    currentPlayer: PlayingPlayer;
    winner: PlayingPlayer | null;
    isDraw: boolean;
    moves: Move[];
}

export function createInitialGameState(): GameState {
    return {
        board: Array.from({ length: MAX_ROWS }, () => new Array<Player>(MAX_COLS).fill(Player.Empty)),
        currentPlayer: Player.Red,
        winner: null,
        isDraw: false,
        moves: []
    };
}
