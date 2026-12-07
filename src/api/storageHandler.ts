import { createInitialGameState, type GameState } from "../state.js";

export const saveGameStateToLocalStorage = (gameState: GameState): void => {
    try {
        const serializedState = JSON.stringify(gameState);
        localStorage.setItem('connect4GameState', serializedState);
    } catch (error) {
        console.error('Fehler beim Speichern des Spielzustands im Local Storage:', error);
        throw new Error('Fehler beim Speichern des Spielzustands im Local Storage');
    }
}

export const loadGameStateFromLocalStorage = (): GameState => {
    try {
        const serializedState = localStorage.getItem('connect4GameState');
        if (serializedState === null) {
            console.warn('Kein gespeicherter Spielzustand im Local Storage gefunden');
            return createInitialGameState();
        }
        const gameState: GameState = JSON.parse(serializedState);
        return gameState;
    } catch (error) {
        console.error('Fehler beim Laden des Spielzustands aus dem Local Storage:', error);
        throw new Error('Fehler beim Laden des Spielzustands aus dem Local Storage');
    }
}