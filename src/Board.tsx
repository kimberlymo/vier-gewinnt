import { Player, type GameState } from "./state.js";
import { Field } from "./Field.js";

interface BoardProps {
    gameState: GameState;
    onSelectColumn: (column: number) => void;
}

export const Board = ({ gameState, onSelectColumn }: BoardProps) => {
    return (
        <div className="board" role="grid" aria-label="Spielbrett mit 7 Spalten und 6 Reihen">
            {gameState.board.map((row, rowIndex) => (
                <div className="row" role="row" key={rowIndex}>
                    {row.map((piece, columnIndex) => (
                        <Field
                            key={columnIndex}
                            piece={piece}
                            disabled={gameState.winner !== null
                                || gameState.isDraw
                                || gameState.board[0][columnIndex] !== Player.Empty}
                            onSelect={() => onSelectColumn(columnIndex)}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};
