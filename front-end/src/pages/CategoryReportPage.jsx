import React from "react";
import { useCategoryReport } from "../hook/useCategoryReport";

const CategoryReportPage = () => {
  const { createReport, loading, error } = useCategoryReport();

  const handleGenerateReport = async () => {
    const fileBlob = await createReport();
    if (fileBlob) {
      const url = window.URL.createObjectURL(new Blob([fileBlob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "category_report.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-lg text-center">
      <h1 className="text-2xl font-bold mb-6">Generate Category Report</h1>
      <button
        onClick={handleGenerateReport}
        className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition"
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Report"}
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
};

export default CategoryReportPage;
