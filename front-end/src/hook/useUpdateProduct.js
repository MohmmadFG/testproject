import { useState } from "react";
import { updateProductApi } from "../APIs/ProductsApi";
export const useUpdateProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateProduct = async (data) => {
    setLoading(true);
    try {
      const result = await updateProductApi(data);
      setError(null);
      return result;
    } catch (err) {
      setError(err.message || "Failed to update product");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateProduct, loading, error };
};
