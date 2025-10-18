import React, { useState } from "react";
import { useDeleteProduct } from "../hook/useDeleteProduct";
const DeleteProductPage = () => {
  const { deleteProduct, loading, error } = useDeleteProduct();
  const [idProduct, setIdProduct] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await deleteProduct(idProduct);
    if (result) setSuccessMessage("Product deleted successfully!");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Delete Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="idProduct"
          placeholder="Product ID"
          value={idProduct}
          onChange={(e) => setIdProduct(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition"
          disabled={loading}
        >
          {loading ? "Deleting..." : "Delete Product"}
        </button>
        {error && <p className="text-red-500">{error}</p>}
        {successMessage && <p className="text-green-500">{successMessage}</p>}
      </form>
    </div>
  );
};

export default DeleteProductPage;
