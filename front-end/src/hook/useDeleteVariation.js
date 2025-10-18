import { useState } from "react";
import { deleteVariationApi } from "../APIs/ProductsApi";
export const useDeleteVariation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteVariation = async (id_variation) => {
    setLoading(true);
    setError(null);
    try {
      const result = await deleteVariationApi(id_variation);
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return null;
    }
  };

  return { deleteVariation, loading, error };
};
