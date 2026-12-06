import { type ComponentPropsWithoutRef, useId } from "react";
import styles from "./InputNumber.module.scss";

interface Props extends ComponentPropsWithoutRef<"input"> {
    label?: string;
    variant?: "small" | "large";
}

export function InputNumber( { label, variant = "small", ...rest }: Props ) {
    const inputId = useId();
    return (
        <div className={ styles.wrapper }>
            {
                label &&
                <label className={ styles.label } htmlFor={ inputId }>
                    { label }
                </label>
            }
            <input
                id={ inputId }
                className={ `${styles.input} ${styles[variant]}` }
                inputMode='numeric'
                type='number'
                { ...rest }
            />
        </div>
    );
}