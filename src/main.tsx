import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import "./index.css";
import HomePage from './pages/application/HomePage.tsx'
import Login from "./pages/authentication/Login.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

import Application from "./pages/application/Application.tsx";
import Signup from "./pages/authentication/Signup.tsx";
import Splash from "./pages/Splash.tsx";
import {SessionProvider} from "./context/session/SessionContext.tsx";
import ConfirmUser from "./pages/authentication/ConfirmUser.tsx";
import Authentication from "./pages/authentication/Authentication.tsx";
import ReportPage from "./pages/application/ReportPage.tsx";
import ForgotPassword from "./pages/authentication/ForgotPassword.tsx";
import PublicReportPage from "./pages/application/PublicReportPage.tsx";

const router = createBrowserRouter([
    {
        element: <Application/>, children: [
            {path: "/home", element: <HomePage/>},
            {path: "/report/:uuid", element: <ReportPage/>}
        ]
    },
    {
        element: <Authentication/>, children: [
            {path: "/login", element: <Login/>},
            {path: "/signup", element: <Signup/>},
            {path: "/forgot-password", element: <ForgotPassword/>},
            {path: "/confirm", element: <ConfirmUser/>}
        ]
    },
    {path: "/", element: <Splash/>},
    {path: "/:key", element: <PublicReportPage/>},

]);

const queryClient = new QueryClient()


ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
        <SessionProvider>
            <QueryClientProvider client={queryClient}>
                <RouterProvider router={router}/>
            </QueryClientProvider>
        </SessionProvider>
)
