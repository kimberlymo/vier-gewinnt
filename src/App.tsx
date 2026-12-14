import { Board } from "./Board.js";
import { createInitialGameState, Player, type GameState } from "./state.js";
import { playMove } from "./game.js";
import { loadGameState, saveGameState } from "./gameService.js";
import { loadGameStateFromLocalStorage, saveGameStateToLocalStorage } from "./api/storageHandler.js";

const getPlayerName = (player: Player): string => {
    if (player === Player.Red) {
        return 'Rot';
    }
    if (player === Player.Blue) {
        return 'Blau';
    }
    return '';
}

const getStatusText = (gameState: GameState): string => {
    if (gameState.winner !== null) {
        return `${getPlayerName(gameState.winner)} gewinnt!`;
    }
    if (gameState.isDraw) {
        return 'Unentschieden!';
    }
    return `${getPlayerName(gameState.currentPlayer)} ist am Zug.`;
}

const getErrorMessage = (error: unknown): string => {
    return error instanceof Error ? error.message : 'Unbekannter Fehler';
}

const cloneGameState = (gameState: GameState): GameState => ({
    ...gameState,
    board: gameState.board.map(row => [...row]),
    moves: gameState.moves.map(move => ({ ...move }))
});

export const App = () => {
    const [gameState, setGameState] = React.useState<GameState>(createInitialGameState);
    const [message, setMessage] = React.useState<string | null>(null);

    const showBoard = (nextGameState: GameState) => {
        setGameState(nextGameState);
        setMessage(null);
    };

    const onClickNewGame = () => {
        showBoard(createInitialGameState());
    };

    const onSelectColumn = (column: number) => {
        const nextGameState = cloneGameState(gameState);
        playMove(nextGameState, column);
        setGameState(nextGameState);
    };

    const onClickLoadGame = async () => {
        try {
            const loadedGameState = await loadGameState();
            showBoard(loadedGameState);
        } catch (error) {
            setMessage(`Laden fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const onClickSaveGame = async () => {
        try {
            await saveGameState(gameState);
            setMessage('Spiel gespeichert.');
        } catch (error) {
            setMessage(`Speichern fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const onClickLoadGameStorage = () => {
        try {
            const loadedGameState = loadGameStateFromLocalStorage();
            showBoard(loadedGameState);
            setMessage('Spiel aus Local Storage geladen.');
        } catch (error) {
            setMessage(`Laden aus Local Storage fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const onClickSaveGameStorage = () => {
        try {
            saveGameStateToLocalStorage(gameState);
            setMessage('Spiel in Local Storage gespeichert.');
        } catch (error) {
            setMessage(`Speichern in Local Storage fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const onClickUndoMove = () => {
        const nextGameState = cloneGameState(gameState);
        const lastMove = nextGameState.moves.pop();

        // Reset the board state and current player if there was a last move
        if (lastMove) {
            nextGameState.board.forEach(row => row[lastMove.column] = Player.Empty);
            nextGameState.currentPlayer = lastMove.player;
            nextGameState.winner = null;
            nextGameState.isDraw = false;
        }
        setGameState(nextGameState);
        showBoard(nextGameState);
    }

    return (
        <div className="App">
            <h1>Vier Gewinnt</h1>
            <p id="game-status" aria-live="polite">{message ?? getStatusText(gameState)}</p>
            <div className="game-actions">
                <button id="new-game" type="button" onClick={onClickNewGame}>Neues Spiel</button>
                <button id="undo-move" type="button" onClick={onClickUndoMove} disabled={gameState.moves.length === 0}>Undo</button>
            </div>
            <Board gameState={gameState} onSelectColumn={onSelectColumn} />

            <section className="persistence">
                <div className="persistence-group">
                    <span className="persistence-label">Server</span>
                    <div className="persistence-buttons">
                        <button id="load-game" type="button" onClick={onClickLoadGame}>Laden</button>
                        <button id="save-game" type="button" onClick={onClickSaveGame}>Speichern</button>
                    </div>
                </div>

                <div className="persistence-group">
                    <span className="persistence-label">Local Storage</span>
                    <div className="persistence-buttons">
                        <button id="load-game-storage" type="button" onClick={onClickLoadGameStorage}>Laden</button>
                        <button id="save-game-storage" type="button" onClick={onClickSaveGameStorage}>Speichern</button>
                    </div>
                </div>
            </section>
        </div>
    );
};
