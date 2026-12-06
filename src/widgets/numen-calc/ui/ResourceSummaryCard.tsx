import { Card } from "@/shared/ui/card/Card.tsx";
import { type Inventory } from "../lib/calculateCraft.ts";
import styles from "./ResourceSummaryCard.module.scss";

interface ResourceSummaryCardProps {
    craft: Inventory;
    result: Inventory;
}

export function ResourceSummaryCard( { craft, result }: ResourceSummaryCardProps ) {
    return (
        <div className={ styles["results-grid"] }>
            <Card>
                <div className={ styles["summary-card__header"] }>
                    <div className={ styles["summary-card__heading"] }>
                        <p className={ styles["summary-card__title"] }>Что нужно скрафтить?</p>
                        <p className={ styles["summary-card__description"] }>
                            Пошаговые операции переработки на станке
                        </p>
                    </div>
                    <span className={ styles["summary-card__badge"] }>Крафт</span>
                </div>

                <hr className={ styles["summary-card__divider"] } />

                <div className={ styles["summary-card__list"] }>
                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунная пыль</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ craft.dust }</p>
                    </div>

                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунный осколок</p>
                            <p className={ styles["summary-card__item-sub"] }>Из лунной пыли</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ craft.fragment }</p>
                    </div>

                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунная призма</p>
                            <p className={ styles["summary-card__item-sub"] }>Из лунных осколков</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ craft.prism }</p>
                    </div>

                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунная эссенция</p>
                            <p className={ styles["summary-card__item-sub"] }>Из лунных призм</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ craft.essence }</p>
                    </div>
                </div>
            </Card>

            <Card>
                <div className={ styles["summary-card__header"] }>
                    <div className={ styles["summary-card__heading"] }>
                        <p className={ styles["summary-card__title"] }>Сколько получится каждого грейда?</p>
                        <p className={ styles["summary-card__description"] }>
                            Итоговый результат в инвентаре после всех крафтов
                        </p>
                    </div>
                    <span className={ styles["summary-card__badge"] }>Итог</span>
                </div>

                <hr className={ styles["summary-card__divider"] } />

                <div className={ styles["summary-card__list"] }>
                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунная пыль</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ result.dust }</p>
                    </div>

                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунный осколок</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ result.fragment }</p>
                    </div>

                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунная призма</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ result.prism }</p>
                    </div>

                    <div className={ styles["summary-card__item"] }>
                        <div className={ styles["summary-card__item-info"] }>
                            <p className={ styles["summary-card__item-name"] }>Лунная эссенция</p>
                        </div>
                        <p className={ styles["summary-card__item-value"] }>{ result.essence }</p>
                    </div>
                </div>
            </Card>
        </div>
    );
}