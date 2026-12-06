import { Card } from "@/shared/ui/card/Card.tsx";
import { InputNumber } from "@/shared/ui/inputNumber/InputNumber";
import { Switch } from "@/shared/ui/switch/Switch.tsx";
import { type Inventory } from "../lib/calculateCraft.ts";
import styles from "./CraftInputCard.module.scss";

interface CraftInputCardProps {
    fragmentLimit: number;
    onFragmentLimitChange: ( value: number ) => void;
    hasInventory: boolean;
    onHasInventoryChange: ( checked: boolean ) => void;
    inventory: Inventory;
    onInventoryChange: ( key: keyof Inventory, value: number ) => void;
}

export function CraftInputCard({
    fragmentLimit,
    onFragmentLimitChange,
    hasInventory,
    onHasInventoryChange,
    inventory,
    onInventoryChange,
}: CraftInputCardProps) {
    return (
        <Card>
            <InputNumber
                variant="large"
                placeholder="500"
                label="Количество осколков предела"
                value={ fragmentLimit || "" }
                onChange={ ( e ) => onFragmentLimitChange( Number( e.target.value ) || 0 ) }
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
                    onChange={ ( e ) => onHasInventoryChange( e.target.checked ) }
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
                            value={ inventory.dust || "" }
                            onChange={ ( e ) => onInventoryChange( "dust", Number( e.target.value ) || 0 ) }
                        />
                        <InputNumber
                            variant="small"
                            label="Лунный осколок"
                            tabIndex={ hasInventory ? 0 : -1 }
                            value={ inventory.fragment || "" }
                            onChange={ ( e ) => onInventoryChange( "fragment", Number( e.target.value ) || 0 ) }
                        />
                        <InputNumber
                            variant="small"
                            label="Лунная призма"
                            tabIndex={ hasInventory ? 0 : -1 }
                            value={ inventory.prism || "" }
                            onChange={ ( e ) => onInventoryChange( "prism", Number( e.target.value ) || 0 ) }
                        />
                        <InputNumber
                            variant="small"
                            label="Лунная эссенция"
                            tabIndex={ hasInventory ? 0 : -1 }
                            value={ inventory.essence || "" }
                            onChange={ ( e ) => onInventoryChange( "essence", Number( e.target.value ) || 0 ) }
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
}