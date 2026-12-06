import { Card } from "@/shared/ui/card/Card.tsx";
import { InputNumber } from "@/shared/ui/inputNumber/InputNumber";
import styles from "./CraftInputCard.module.scss";
import { Switch } from "@/shared/ui/switch/Switch.tsx";
import { useState } from "react";


export function CraftInputCard() {
    const [ hasInventory, setHasInventory ] = useState( false );
    return (
        <Card>
            <InputNumber
                variant="large"
                placeholder="500"
                label="Количество осколков предела"
            />
            <div className={ styles["inventory-toggle"] }>
                <div className={ styles["inventory-toggle__info"] }>
                    <p className={ styles["inventory-toggle__title"] }>У меня уже есть ресурсы</p>
                    <p className={ styles["inventory-toggle__description"] }>
                        Учитывать имеющиеся в инвентаре пыль, осколки, призмы и эссенции
                    </p>
                </div>
                <Switch
                    checked={ hasInventory }
                    onChange={ ( e ) => setHasInventory( e.target.checked ) }
                />
            </div>
            <div
                className={ `${styles["inventory-collapse"]} ${
                    hasInventory ? styles["inventory-collapse--open"] : ""
                }` }
                aria-hidden={ !hasInventory }
            >
                <div className={ styles["inventory-collapse__inner"] }>
                    <div className={ styles["inventory-grid"] }>
                        <InputNumber
                            variant="small"
                            label="Лунная пыль"
                            tabIndex={ hasInventory ? 0 : -1 }
                        />
                        <InputNumber
                            variant="small"
                            label="Лунный осколок"
                            tabIndex={ hasInventory ? 0 : -1 }
                        />
                        <InputNumber
                            variant="small"
                            label="Лунная призма"
                            tabIndex={ hasInventory ? 0 : -1 }
                        />
                        <InputNumber
                            variant="small"
                            label="Лунная эссенция"
                            tabIndex={ hasInventory ? 0 : -1 }
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
}