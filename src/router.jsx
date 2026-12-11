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
import Checkout from "./Pages/Checkout/Checkout.jsx";
import ProtectedRouter from "./ProtectedRouter.jsx";
import ProfileLayout from "./Pages/Profile/ProfileLayout.jsx";
import ProfileInfo from "./Pages/Profile/ProfileInfo.jsx";
import ProfileSettings from "./Pages/Profile/ProfileSettings.jsx";
import ProfileOrders from "./Pages/Profile/ProfileOrders.jsx";
import ProductsPage from "./Pages/Products/ProductsPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products/:id", element: <ProductDetails /> },
      { path:"products", element: <ProductsPage />},

      {
        element: <ProtectedRouter />,
        children: [
          { path: "cart", element: <Cart /> },
          { path: "checkout", element: <Checkout /> },
          {
            path: "profile",
            element: <ProfileLayout />,
            children: [
              { index: true, element: <ProfileInfo /> },
              { path: "settings", element: <ProfileSettings /> },
              { path: "orders", element: <ProfileOrders /> }
            ]
          }
        ]
      }
    ]
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> }
    ]
  }
]);

export default router;