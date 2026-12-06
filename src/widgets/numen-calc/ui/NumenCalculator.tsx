import { CraftInputCard } from "@/widgets/numen-calc/ui/CraftInputCard.tsx";
import { ResourceSummaryCard } from "@/widgets/numen-calc/ui/ResourceSummaryCard.tsx";
import styles from "./NumenCalculator.module.scss";
import { CraftMetricsCard } from "@/widgets/numen-calc/ui/CraftMetricsCard.tsx";
import { calculateNumen, type Inventory } from "@/widgets/numen-calc/lib/calculateCraft.ts";
import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "numen-calc-state";

const INITIAL_INVENTORY: Inventory = {
    dust: 0,
    fragment: 0,
    prism: 0,
    essence: 0,
};

interface SavedCalcState {
    fragmentLimit: number;
    hasInventory: boolean;
    inventory: Inventory;
}

const DEFAULT_STATE: SavedCalcState = {
    fragmentLimit: 0,
    hasInventory: false,
    inventory: INITIAL_INVENTORY,
};

function loadInitialState(): SavedCalcState {
    try {
        const raw = localStorage.getItem( STORAGE_KEY );
        if ( !raw ) return DEFAULT_STATE;

        const parsed = JSON.parse( raw ) as Partial<SavedCalcState>;
        return {
            fragmentLimit: Number( parsed.fragmentLimit ) || 0,
            hasInventory: Boolean( parsed.hasInventory ),
            inventory: {
                dust: Number( parsed.inventory?.dust ) || 0,
                fragment: Number( parsed.inventory?.fragment ) || 0,
                prism: Number( parsed.inventory?.prism ) || 0,
                essence: Number( parsed.inventory?.essence ) || 0,
            },
        };
    } catch {
        return DEFAULT_STATE;
    }
}

export function NumenCalculator() {
    const [ initialState ] = useState( loadInitialState );

    const [ fragmentLimit, setFragmentLimit ] = useState<number>( initialState.fragmentLimit );
    const [ hasInventory, setHasInventory ] = useState<boolean>( initialState.hasInventory );
    const [ inventory, setInventory ] = useState<Inventory>( initialState.inventory );

    useEffect(() => {
        try {
            const stateToSave: SavedCalcState = {
                fragmentLimit,
                hasInventory,
                inventory,
            };
            localStorage.setItem( STORAGE_KEY, JSON.stringify( stateToSave ) );
        } catch {
            // Игнорируем ошибку, если localStorage недоступен (например, режим инкогнито или переполнение)
        }
    }, [ fragmentLimit, hasInventory, inventory ]);

    const handleInventoryChange = ( key: keyof Inventory, value: number ) => {
        setInventory(( prev ) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleReset = () => {
        setFragmentLimit( 0 );
        setHasInventory( false );
        setInventory( INITIAL_INVENTORY );
        localStorage.removeItem( STORAGE_KEY );
    };

    const calculation = useMemo(
        () => calculateNumen( fragmentLimit, hasInventory ? inventory : undefined ),
        [ fragmentLimit, hasInventory, inventory ],
    );

    return (
        <div className={ styles["page-header"] }>
            <div className={ styles["page-header__content"] }>
                <div className={ styles["page-header__info"] }>
                    <p className={ styles["page-header__title"] }>Калькулятор лунного крафта</p>
                    <p className={ styles["page-header__description"] }>
                        Расчет переработки осколков предела в лунные ресурсы по цепочке грейдов
                    </p>
                </div>
                <button className={ styles["reset-button"] } onClick={ handleReset }>
                    Сбросить
                </button>
            </div>
            <CraftInputCard
                fragmentLimit={ fragmentLimit }
                onFragmentLimitChange={ setFragmentLimit }
                hasInventory={ hasInventory }
                onHasInventoryChange={ setHasInventory }
                inventory={ inventory }
                onInventoryChange={ handleInventoryChange }
            />
            <CraftMetricsCard
                fragments={ calculation.fragments }
                spheres={ calculation.spheres }
                numens={ calculation.numens }
            />
            <ResourceSummaryCard
                craft={ calculation.craft }
                result={ calculation.result }
            />
        </div>
    );
}