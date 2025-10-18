import React from "react";
import { Formik, Form, Field } from "formik";
import { useAddVariation } from "../hook/useAddVariation";
const AddVariation = () => {
  const { createVariation, loading, error, message } = useAddVariation();

  return (
    <div className="container mx-auto p-6 max-w-md">
      <h2 className="text-xl font-bold mb-4">Add New Variation</h2>

      <Formik
        initialValues={{
          id_product: "",
          color: "",
          size: "",
          price: "",
          imagename: "",
          stock: "",
        }}
        onSubmit={async (values, { resetForm }) => {
          try {
            await createVariation(values);
            resetForm();
            alert("Variation added successfully!");
          } catch (e) {
            console.error(e);
          }
        }}
      >
        <Form className="flex flex-col gap-3">
          <label>Product ID:</label>
          <Field name="id_product" className="border p-2 rounded" />

          <label>Color:</label>
          <Field name="color" className="border p-2 rounded" />

          <label>Size:</label>
          <Field name="size" className="border p-2 rounded" />

          <label>Price:</label>
          <Field name="price" type="number" className="border p-2 rounded" />

          <label>Image Name:</label>
          <Field name="imagename" className="border p-2 rounded" />

          <label>Stock:</label>
          <Field name="stock" type="number" className="border p-2 rounded" />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Adding..." : "Add Variation"}
          </button>

          {error && <p className="text-red-500">{error}</p>}
          {message && <p className="text-green-500">{message}</p>}
        </Form>
      </Formik>
    </div>
  );
};

export default AddVariation;
