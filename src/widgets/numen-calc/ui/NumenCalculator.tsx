import { CraftInputCard } from "@/widgets/numen-calc/ui/CraftInputCard.tsx";

export function NumenCalculator() {
    return (
        <>
            <p>Калькулятор лунного крафта</p>
            <p>Расчет переработки осколков предела в лунные ресурсы по цепочке грейдов</p>
            <CraftInputCard />
        </>
    );
}