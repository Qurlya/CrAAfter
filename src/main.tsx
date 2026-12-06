import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { router } from "@/app/router/RoutesConfig.tsx";
import { RouterProvider } from "react-router-dom";
import "@fontsource-variable/manrope";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/fira-code";
import "@/app/styles/index.scss";

createRoot( document.getElementById( "root" )! ).render(
    <StrictMode>
        <RouterProvider router={ router } />
    </StrictMode>,
);
