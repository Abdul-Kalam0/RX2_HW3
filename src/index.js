import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { store } from "./store";
import { Provider } from "react-redux";

import App from "./App";
import { Inventory } from "./pages/Inventory";
import { InventoryForm } from "./pages/InventoryForm";
import { RemainingItem } from "./pages/RemainingItem";
import { RemovedItem } from "./pages/RemovedItem";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/form", element: <InventoryForm /> },
  { path: "/remaining-items", element: <RemainingItem /> },
  { path: "/removed-items", element: <RemovedItem /> },
  { path: "/inventory", element: <Inventory /> },
]);

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
