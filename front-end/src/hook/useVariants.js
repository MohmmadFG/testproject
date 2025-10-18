import { useState, useEffect } from "react";
import { fetchAllVariants } from "../APIs/VariantsApi";
import { toast } from "react-toastify";

export default function useVariants() {
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getVariants = async () => {
      try {
        const data = await fetchAllVariants();
        setVariants(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch product variations");
      } finally {
        setLoading(false);
      }
    };
    getVariants();
  }, []);

  return { variants, loading };
}
