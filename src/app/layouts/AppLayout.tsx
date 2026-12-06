import { Outlet } from "react-router-dom";
import styles from "./AppLayout.module.scss";

export function AppLayout() {
    return (
        <div className={ styles.layout }>
            <main className={ styles.container }>
                <Outlet />
            </main>
        </div>
    );
}