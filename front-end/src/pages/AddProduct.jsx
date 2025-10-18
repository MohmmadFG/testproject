import React from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import useAddProduct from "../hook/useAddProduct";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddProduct() {
  const { addProduct, loading } = useAddProduct();

  const validationSchema = Yup.object({
    name_product: Yup.string().required("Product name is required"),
    description_product: Yup.string().required("Description is required"),
    category_product: Yup.string().required("Category is required"),
    discounts: Yup.number()
      .min(0, "Discount must be 0 or higher")
      .required("Discount is required"),
    discountType: Yup.string()
      .oneOf(["percentage", "fixed"], "Invalid discount type")
      .required("Discount type is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    await addProduct(values);
    resetForm();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">Add New Product</h1>

      <Formik
        initialValues={{
          name_product: "",
          description_product: "",
          category_product: "",
          discounts: "",
          discountType: "percentage",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md space-y-5 border border-gray-200">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Product Name
              </label>
              <Field
                name="name_product"
                className="w-full border-2 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-300 focus:outline-none"
              />
              {errors.name_product && touched.name_product && (
                <p className="text-red-500 text-sm">{errors.name_product}</p>
              )}
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Description
              </label>
              <Field
                as="textarea"
                name="description_product"
                className="w-full border-2 border-gray-300 rounded-lg p-2 h-20 focus:ring-2 focus:ring-blue-300 focus:outline-none"
              />
              {errors.description_product && touched.description_product && (
                <p className="text-red-500 text-sm">
                  {errors.description_product}
                </p>
              )}
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Category
              </label>
              <Field
                name="category_product"
                className="w-full border-2 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-300 focus:outline-none"
              />
              {errors.category_product && touched.category_product && (
                <p className="text-red-500 text-sm">
                  {errors.category_product}
                </p>
              )}
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Discount
              </label>
              <Field
                name="discounts"
                type="number"
                className="w-full border-2 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-300 focus:outline-none"
              />
              {errors.discounts && touched.discounts && (
                <p className="text-red-500 text-sm">{errors.discounts}</p>
              )}
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Discount Type
              </label>
              <Field
                as="select"
                name="discountType"
                className="w-full border-2 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-300 focus:outline-none"
              >
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed</option>
              </Field>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300 disabled:opacity-60"
            >
              {loading ? "Adding..." : "Add Product"}
            </button>
          </Form>
        )}
      </Formik>

      <ToastContainer position="top-center" />
    </div>
  );
}
