import React from "react";
import useVariants from "../hook/useVariants";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Variants() {
  const { variants, loading } = useVariants();

  if (loading) return <p className="text-center mt-10 text-lg">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Product Variations
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {variants.map((variant) => (
          <div
            key={variant.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg p-5 transition-all duration-300 flex flex-col items-center"
          >
            <img
              src={variant.imageurl || "https://via.placeholder.com/150"}
              alt={variant.color}
              className="w-32 h-32 object-cover rounded-lg mb-4"
            />
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Color: <span className="text-blue-600">{variant.color}</span>
            </h2>
            <p className="text-gray-600 text-sm">Size: {variant.size}</p>
            <p className="text-gray-600 text-sm">Stock: {variant.stock}</p>
            <p className="text-green-600 text-sm font-bold">
              Price: ${variant.price}
            </p>
            <p className="text-gray-400 text-xs mt-2">
              Product ID: {variant.id_product}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
