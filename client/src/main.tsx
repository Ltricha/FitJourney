import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
// import App from "./App.tsx";
import Layout from "./shared/layout/Layout.tsx";
import CreateReport from "./features/report/pages/CreateReport.tsx";

const router = createBrowserRouter([
  {
    Component: Layout,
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
