import { useState } from "react";
import { addNewProduct } from "../APIs/ProductsApi";
import { toast } from "react-toastify";

export default function useAddProduct() {
  const [loading, setLoading] = useState(false);

  const addProduct = async (productData) => {
    setLoading(true);
    try {
      const result = await addNewProduct(productData);
      toast.success("Product added successfully!");
      return result;
    } catch (err) {
      console.error(err);
      toast.error(" Failed to add product");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { addProduct, loading };
}
