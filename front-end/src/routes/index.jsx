import Login from "../pages/Login";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Variants from "../pages/Variants";
import AddProduct from "../pages/AddProduct";
import AddVariation from "../pages/AddVariation";
import { createBrowserRouter } from "react-router-dom";
import EditProduct from "../pages/EditProduct";
import UpdateVariationPage from "../pages/UpdateVariationPage";
import DeleteProductPage from "../pages/DeleteProductPage";
import DeleteVariationPage from "../pages/DeleteVariationPage";
import CategoryReportPage from "../pages/CategoryReportPage";
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/home/product/all-product",
    element: <Products />,
  },
  {
    path: "/home/product/all-variants",
    element: <Variants />,
  },
  {
    path: "/home/product/new-product",
    element: <AddProduct />,
  },
  {
    path: "/home/product/new-variation",
    element: <AddVariation />,
  },
  {
    path: "/home/product/change",
    element: <EditProduct />,
  },
  {
    path: "/home/product/variation/change",
    element: <UpdateVariationPage />,
  },
  {
    path: "/home/product/remove",
    element: <DeleteProductPage />,
  },
  {
    path: "/home/product/variation/remove",
    element: <DeleteVariationPage />,
  },
  {
    path: "/home/report/category",
    element: <CategoryReportPage />,
  },
]);

export default router;
