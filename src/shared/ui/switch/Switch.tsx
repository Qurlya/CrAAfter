import { type ComponentPropsWithoutRef } from "react";
import styles from "./Switch.module.scss";

type Props = Omit<ComponentPropsWithoutRef<"input">, "type">;

export function Switch( { className, ...rest }: Props ) {
    return (
        <label className={ `${styles["switch__wrapper"]} ${className ?? ""}` }>
            <input
                type="checkbox"
                className={ styles["switch__input"] }
                { ...rest }
            />
            <span className={ styles["switch__track"] } />
        </label>
    );
}