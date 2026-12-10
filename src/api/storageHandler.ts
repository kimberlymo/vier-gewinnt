import { createInitialGameState, type GameState } from "../state.js";

const STORAGE_KEY = 'connect4GameState';

export const saveGameStateToLocalStorage = (gameState: GameState): void => {
    try {
        const serializedState = JSON.stringify(gameState);
        localStorage.setItem(STORAGE_KEY, serializedState);
    } catch (error) {
        const errorMessage = 'Fehler beim Speichern des Spielzustands im Local Storage:';
        console.error(errorMessage, error);
        throw new Error(errorMessage);
    }
}

export const loadGameStateFromLocalStorage = (): GameState => {
    try {
        const serializedState = localStorage.getItem(STORAGE_KEY);
        if (serializedState === null) {
            console.warn('Kein gespeicherter Spielzustand im Local Storage gefunden');
            return createInitialGameState();
        }
        const gameState: GameState = JSON.parse(serializedState);
        return gameState;
    } catch (error) {
        const errorMessage = 'Fehler beim Laden des Spielzustands aus dem Local Storage:';
        console.error(errorMessage, error);
        throw new Error(errorMessage);
    }
}