import { useState } from "react";
import { generateCategoryReport } from "../APIs/reportApi";
export const useCategoryReport = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const fileBlob = await generateCategoryReport();
      setLoading(false);
      return fileBlob;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return null;
    }
  };

  return { createReport, loading, error };
};
