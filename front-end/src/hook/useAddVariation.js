import { useState } from "react";
import { addNewVariation } from "../APIs/ProductsApi";
export const useAddVariation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const [data, setData] = useState(null);

  const createVariation = async (variationData) => {
    try {
      setLoading(true);
      setError(null);
      const res = await addNewVariation(variationData);
      setData(res.data);
      setMessage(res.message);
      return res;
    } catch (err) {
      console.error("Error adding variation:", err);
      setError(err.response?.data?.message || "Something went wrong");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createVariation, loading, error, message, data };
};
