import { useState } from "react";
import { deleteProductApi } from "../APIs/ProductsApi";
export const useDeleteProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteProduct = async (id_product) => {
    setLoading(true);
    setError(null);

    try {
      const result = await deleteProductApi(id_product);
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return null;
    }
  };

  return { deleteProduct, loading, error };
};
