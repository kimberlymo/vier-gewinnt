import { Player } from "./state.js";

interface FieldProps {
    piece: Player;
    disabled: boolean;
    onSelect: () => void;
}

export const Field = ({ piece, disabled, onSelect }: FieldProps) => {
    const slotBlue = piece === Player.Blue ? "slot blue" : "slot";
    const slotClassName = piece === Player.Red ? "slot red" : slotBlue;

    return (
        <button
            className="field"
            type="button"
            role="gridcell"
            disabled={disabled}
            onClick={onSelect}
        >
            <span className={slotClassName}></span>
        </button>
    );
};
