import { createBrowserRouter, Navigate } from "react-router-dom";

import { PrivateRoutes, PublicRoutes } from '../interfaces/routes';
import { Login, User, Home, Note } from "../modules";
import { AuthGuard } from "../guards";
import Dashboard from '../modules/dashboard/pages/Dashboard';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={PrivateRoutes.PRIVATE}/>,
  },
  {
    path: PublicRoutes.LOGIN,
    element: <Login />,
  },
  {
    element: <AuthGuard />,
    children: [
      {
        path: `${PrivateRoutes.PRIVATE}/*`,
        element: <Dashboard/>,
        children: [
          {
            path: "",
            element: <Navigate to={PrivateRoutes.USER}/>,
          },
          {
            path: PrivateRoutes.USER,
            element: <User/>,
          },
          {
            path: PrivateRoutes.HOME,
            element: <Home/>,
          },
          {
            path: PrivateRoutes.NOTE,
            element: <Note/>,
          },
        ]
      }
    ]
  }
]);
