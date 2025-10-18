import useProducts from "../hook/useProducts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Products() {
  const { products, loading, error } = useProducts();

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) {
    toast.error("Failed to load products");
    return (
      <p className="text-center mt-10 text-red-500">Error loading products</p>
    );
  }

  return (
    <div className="p-5 min-h-screen bg-gray-50">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="text-2xl font-bold mb-5 text-center text-gray-800">
        Products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-lg shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
          >
            <h2 className="text-lg font-semibold mb-2">
              {product.name_product}
            </h2>
            <p className="text-gray-600 mb-3 text-sm">
              {product.description_product}
            </p>
            <p className="font-medium">
              Category:{" "}
              <span className="text-blue-500">{product.category_product}</span>
            </p>
            <p className="font-medium">
              Discount:{" "}
              <span className="text-green-600">
                {product.discountType === "percentage"
                  ? `${product.discounts}%`
                  : `$${product.discounts}`}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
