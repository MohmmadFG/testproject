import { useState } from "react";
import { updateVariationApi } from "../APIs/ProductsApi";
export const useUpdateVariation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateVariation = async (variationData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await updateVariationApi(variationData);
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return null;
    }
  };

  return { updateVariation, loading, error };
};
