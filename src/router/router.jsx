import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import LoadingPage from "../components/Loadingpage/LoadingPage";
import AboutUs from "../pages/AboutUs/AboutUs";
import Error from "../pages/Error/Error";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        HydrateFallback: LoadingPage,
        // errorElement: <Error></Error>,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: '/coverage',
                Component: Coverage,
                loader: () => fetch('/warehouses.json').then(res => res.json())
            },
            {
                path: '/about-us',
                Component: AboutUs,
            },

            {
                path: '/*',
                Component: Error,
            },

        ]
    },
    {
        path: "/",
        Component: AuthLayout,
        HydrateFallback: LoadingPage,
        errorElement: <Error></Error>,
        children: [
            {
                path: '/login',
                Component: Login
            },
            {
                path: '/register',
                Component: Register
            },
            {
                

            },
        ]
    }
]);