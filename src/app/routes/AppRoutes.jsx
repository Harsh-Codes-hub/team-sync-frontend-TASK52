import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../../features/auth/ui/pages/Login";
import Register from "../../features/auth/ui/pages/Register";
import Home from "../../features/dashboard/ui/pages/Home";
import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { currentLoggedEmployee } from "../../features/auth/states/auth/authAction";
import ProtectedRoute from "../ProtectedRoutes/ProtectedRoute";
import PublicRoute from "../ProtectedRoutes/PublicRoute";

const AppRoutes = () => {
  let dispatch = useDispatch();
  useEffect(() => {
    (() => {
      dispatch(currentLoggedEmployee);
    })();
  }, []);

  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/home",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <DashboardLayout />,
          children: [
            {
              path: "",
              element: <Home />,
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
