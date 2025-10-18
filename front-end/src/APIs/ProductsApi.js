import axios from "axios";

export const getProducts = async () => {
  const res = await axios.get("http://localhost:3000/product");
  return res.data;
};
export const addNewProduct = async (productData) => {
  const res = await axios.post(
    "http://localhost:3000/product/add-one",
    productData,
    {
      withCredentials: true,
    }
  );
  return res.data;
};
export const addNewVariation = async (variationData) => {
  const res = await axios.post(
    "http://localhost:3000/product/add-variation",
    variationData,
    {
      withCredentials: true,
    }
  );
  return res.data;
};
export const updateProductApi = async (data) => {
  try {
    if (!data.id) throw new Error("Product id is required");
    const { id, ...updateData } = data;
    const response = await axios.put(
      `http://localhost:3000/product/${id}`,
      updateData,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (err) {
    throw err.response?.data || err;
  }
};
export const updateVariationApi = async (variationData) => {
  const { id, ...data } = variationData;

  if (!id) throw new Error("Variation ID is required");

  try {
    const response = await axios.put(
      `http://localhost:3000/product/variation/${id}`,
      data,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (err) {
    throw new Error(
      err.response?.data?.message || "Failed to update variation"
    );
  }
};

export const deleteProductApi = async (id_product) => {
  if (!id_product) throw new Error("Product ID is required");

  try {
    const response = await axios.delete(
      `http://localhost:3000/product/remove-one`,
      {
        withCredentials: true,
        params: { id_product },
      }
    );

    return response.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Failed to delete product");
  }
};

export const deleteVariationApi = async (id_variation) => {
  if (!id_variation) throw new Error("Variation ID is required");

  try {
    const response = await axios.delete(
      `http://localhost:3000/product/variation/remove-one`,
      {
        params: { id_variation },
        withCredentials: true,
      }
    );
    return response.data;
  } catch (err) {
    throw new Error(
      err.response?.data?.message || "Failed to delete variation"
    );
  }
};
