import React from "react";
import { useUpdateProduct } from "../hook/useUpdateProduct";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function EditProduct() {
  const { updateProduct, loading, error } = useUpdateProduct();

  const validationSchema = Yup.object({
    productId: Yup.string().required("Product ID is required"),
    name_product: Yup.string().max(100, "Name too long"),
    description_product: Yup.string().max(500, "Description too long"),
    discountType: Yup.string(),
    discounts: Yup.number().min(0, "Discount must be at least 0"),
  });

  const initialValues = {
    productId: "",
    name_product: "",
    description_product: "",
    discountType: "",
    discounts: "",
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const { productId, ...otherValues } = values;

      const filteredValues = Object.fromEntries(
        Object.entries(otherValues).filter(([, v]) => v !== "" && v !== null)
      );

      if (Object.keys(filteredValues).length === 0) {
        alert("Please fill at least one field to update");
        setSubmitting(false);
        return;
      }

      await updateProduct({ id: productId, ...filteredValues });
      alert("Product updated successfully!");
      resetForm();
    } catch {
      alert("Failed to update product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Edit Product</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div className="flex flex-col">
              <label className="mb-1 font-medium">
                Product ID<span className="text-red-500">*</span>:
              </label>
              <Field
                name="productId"
                className="border border-gray-300 rounded p-2"
                placeholder="Enter product ID"
              />
              <ErrorMessage
                name="productId"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Name:</label>
              <Field
                name="name_product"
                className="border border-gray-300 rounded p-2"
                placeholder="Enter product name"
              />
              <ErrorMessage
                name="name_product"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Description:</label>
              <Field
                name="description_product"
                className="border border-gray-300 rounded p-2"
                placeholder="Enter description"
              />
              <ErrorMessage
                name="description_product"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Discount Type:</label>
              <Field
                name="discountType"
                className="border border-gray-300 rounded p-2"
                placeholder="Enter discount type"
              />
              <ErrorMessage
                name="discountType"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Discounts:</label>
              <Field
                name="discounts"
                type="number"
                className="border border-gray-300 rounded p-2"
                placeholder="Enter discounts"
              />
              <ErrorMessage
                name="discounts"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
            >
              {isSubmitting || loading ? "Updating..." : "Update Product"}
            </button>
          </Form>
        )}
      </Formik>

      {error && <p className="text-red-500 mt-4 text-center">Error: {error}</p>}
    </div>
  );
}
