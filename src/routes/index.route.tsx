import { createBrowserRouter, Navigate } from "react-router-dom";
import { AUTH_ROUTES } from "./routes.route";
import AuthLayout from "../auth/layout";
import Login from "../auth/Login";
import AuthCallback from "../auth/AuthCallback";

const router = createBrowserRouter([
  {
    path: AUTH_ROUTES.INDEX,
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to={AUTH_ROUTES.LOGIN} replace />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "callback",
        element: <AuthCallback />,
      },
    ],
  },
]);

export default router;
