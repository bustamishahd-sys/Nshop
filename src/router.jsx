import { createBrowserRouter } from "react-router";
import MainLayout from "./Layout/MainLayout";
import Home from "./Pages/Home/Home.jsx";
import Login from "./Pages/Login/Login.jsx";
import Register from "./Pages/Register/Register.jsx";
import ForgotPassword from "./Pages/Forgot Password/ForgotPassword.jsx";
import ResetPassword from "./Pages/ResetPassword/ResetPassword.jsx";
import AuthLayout from "./Layout/AuthLayout";   
import ProductDetails from "./Pages/ProductDetails.jsx";
import Cart from "./Pages/Cart/Cart.jsx";
const router = createBrowserRouter([
{
    path: "/",
    element: <MainLayout />,
    children: [
        {   index: true, element: <Home /> },
        {
            path:'products/:id', element:<ProductDetails />
        },
        {
            path:'cart', element:<Cart />
        }

    ]
},
{
    element: <AuthLayout />,
    children: [  
        {path: "/login", element: <Login />},
        {path: "/register", element: <Register />},
        {path: "/forgot-password", element: <ForgotPassword />},
        {path: "/reset-password", element: <ResetPassword />}
    ] 
}
]);
export default router;
