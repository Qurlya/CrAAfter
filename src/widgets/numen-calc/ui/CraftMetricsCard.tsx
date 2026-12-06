import { Card } from "@/shared/ui/card/Card.tsx";
import styles from "./CraftMetricsCard.module.scss";

interface CraftMetricsCardProps {
    fragments: number;
    spheres: number;
    numens: number;
}

export function CraftMetricsCard( { fragments, spheres, numens }: CraftMetricsCardProps ) {
    return (
        <Card>
            <div className={ styles["metrics-card"] }>
                <div className={ styles["metrics-card__item"] }>
                    <p className={ styles["metrics-card__label"] }>Осколков предела понадобится</p>
                    <p className={ styles["metrics-card__value"] }>{ fragments }</p>
                </div>

                <div className={ styles["metrics-card__divider"] } />

                <div className={ styles["metrics-card__item"] }>
                    <p className={ styles["metrics-card__label"] }>Сфер предела понадобится</p>
                    <p className={ styles["metrics-card__value"] }>{ spheres }</p>
                </div>

                <div className={ styles["metrics-card__divider"] } />

                <div className={ styles["metrics-card__item"] }>
                    <p className={ styles["metrics-card__label"] }>Получится нумена 4-уровня</p>
                    <p
                        className={ `${styles["metrics-card__value"]} ${styles["metrics-card__value--primary"]}` }
                    >
                        { numens }
                    </p>
                </div>
            </div>
        </Card>
    );
}