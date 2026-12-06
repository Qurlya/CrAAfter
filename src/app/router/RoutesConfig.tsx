import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "./routesConst.ts";
import { AppLayout } from "@/app/layouts/AppLayout.tsx";
import MainPage from "@/pages/MainPage.tsx";
import NumenPage from "@/pages/NumenPage.tsx";


export const routesConfig = [
    {
        element: <AppLayout />,
        children: [
            {
                path: ROUTES.MAIN,
                element: <MainPage />,
            },
            {
                path: ROUTES.NUMEN,
                element: <NumenPage />,
            },
        ],
    },
];

export const router = createBrowserRouter( routesConfig );
