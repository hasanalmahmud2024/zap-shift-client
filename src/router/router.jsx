import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AboutUs from "../pages/AboutUs/AboutUs";
import Error from "../pages/Error/Error";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../pages/Auth/Register/Register";
import PrivateRoute from "./PrivateRoute";
import BeRider from "../pages/BeRider/BeRider";
import SendParcel from "../pages/SendParcel/SendParcel";
import Login from "../pages/Auth/Login/Login";
import LoadingPage from "../components/Loadingpage/LoadingPage";
import DashboardLayout from "../layouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentSuccess from "../pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancel from "../pages/Dashboard/Payment/PaymentCancel";
import PaymentHistory from "../pages/Dashboard/PaymentHistory/PaymentHistory";
import Profile from "../pages/Dashboard/Profile/Profile";
import UserDashboard from "../pages/Dashboard/UserDashboard/UserDashboard";
import RiderApproval from "../pages/Dashboard/RiderApprovral/RiderApproval";
import UserManagement from "../pages/Dashboard/UserManagement/UserManagement";
import AdminRoute from "./AdminRoute";
import AssignRider from "../pages/Dashboard/AssignRider/AssignRider";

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
                path: '/be-a-rider',
                element: <PrivateRoute><BeRider></BeRider></PrivateRoute>,
                loader: () => fetch('/warehouses.json').then(res => res.json())
            },
            {
                path: '/send-parcel',
                element: <PrivateRoute><SendParcel></SendParcel></PrivateRoute>,
                loader: () => fetch('/warehouses.json').then(res => res.json())
            },
            {
                path: '/*',
                Component: Error,
            },

        ]
    },
    {
        path: "auth",
        Component: AuthLayout,
        HydrateFallback: LoadingPage,
        errorElement: <Error></Error>,
        children: [
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register',
                Component: Register
            },
        ]
    },
    {
        path: 'dashboard',
        element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
        HydrateFallback: LoadingPage,
        // errorElement: <Error></Error>,
        children: [
            {
                index: true,
                Component: UserDashboard,
            },
            {
                path: 'profile',
                Component: Profile,
            },
            {
                path: 'my-parcels',
                Component: MyParcels,
            },
            {
                path: 'payment-history',
                Component: PaymentHistory,
            },
            {
                path: 'payment/:parcelId',
                Component: Payment,
            },
            {
                path: 'payment-success',
                Component: PaymentSuccess,
            },
            {
                path: 'payment-cancelled',
                Component: PaymentCancel,
            },
            {
                path: '/dashboard/rider-approval',
                element: <AdminRoute><RiderApproval></RiderApproval></AdminRoute>
            },
            {
                path: '/dashboard/assign-rider',
                element: <AdminRoute><AssignRider></AssignRider></AdminRoute>
            },
            {
                path: '/dashboard/user-management',
                element: <AdminRoute><UserManagement></UserManagement></AdminRoute>
            },
            {
                path: '/dashboard/*',
                Component: Error,
            },
        ]
    }
]);