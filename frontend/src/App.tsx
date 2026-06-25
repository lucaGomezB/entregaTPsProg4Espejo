import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import CategoriesPage from "./pages/CategoriesPage";
import ProductsPage from "./pages/ProductsPage";
import IngredientsPage from "./pages/IngredientsPage";
import PedidosPage from "./pages/PedidosPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/categorias" replace /> },
      { path: "categorias", element: <CategoriesPage /> },
      { path: "productos", element: <ProductsPage /> },
      { path: "ingredientes", element: <IngredientsPage /> },
      { path: "pedidos", element: <PedidosPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
