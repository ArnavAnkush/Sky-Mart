import React from "react";
import { createBrowser, RouterProvider } from "react-router";
import AuthLayout from "../layout/AuthLayout";

const AppRoutes = () => {
  let router = createBrowser([
    {
      path: "/",
      element: <AuthLayout />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
