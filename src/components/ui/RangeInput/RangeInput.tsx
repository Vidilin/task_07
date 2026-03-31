import styles from "./RangeInput.module.css";
import React, {useCallback} from "react";

export interface RangeNumberInputProps {
    label: string
    min: number
    max: number
    step?: number
    value: number
    onChange: (value: number) => void
    unit?: string
    formatValue?: (v: number) => string
    disabled?: boolean,
    testId?: string
}

export function RangeInput(props: RangeNumberInputProps) {
    const unit = props.unit ? " (" + props.unit + ")" : "";
    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            let v = Number(e.target.value);
            if (isNaN(v)) return;
            if (v < props.min) v = props.min;
            if (v > props.max) v = props.max;
            props.onChange(v);
        },
        [props.min, props.max, props.onChange]
    );

    return (
        <div className={styles.container}>
            <label className={styles.label}>
                <span>{props.label}{unit}</span>
                <span className={styles.value}>
                    <input
                        type="number"
                        min={props.min}
                        max={props.max}
                        value={props.value}
                        disabled={props.disabled}
                        onChange={handleInputChange}
                        className={styles.input}
                        data-testid={props.testId}
                    />
                </span>
            </label>

            <input
                type="range"
                min={props.min}
                max={props.max}
                step={props.step}
                value={props.value}
                disabled={props.disabled}
                onChange={(e) => props.onChange(Number(e.target.value))}
                className={styles.slider}
            />
        </div>
    );
}