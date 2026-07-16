import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";

import AuthLayout from "./shared/layout/AuthLayout.tsx";
import CreateReport from "./features/report/pages/CreateReport.tsx";
import Login from "./features/auth/pages/Login.tsx";

const router = createBrowserRouter([
  { path: "/login", Component: Login },
  {
    Component: AuthLayout,
    children: [
      { index: true, element: <>Hello World</> },
      { path: "report/create-report", Component: CreateReport },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
