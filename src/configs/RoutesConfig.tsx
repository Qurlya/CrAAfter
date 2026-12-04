import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "./RoutesConst";
import AppLayout from "@/layout/AppLayout.tsx";
import MainPage from "@/pages/MainPage.tsx";


export const routesConfig = [
    {
        element: <AppLayout />,
        children: [
            {
                path: ROUTES.MAIN,
                element: <MainPage />,
            },
        ],
    },
];

export const router = createBrowserRouter( routesConfig );
