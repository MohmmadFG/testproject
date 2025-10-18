import axios from "axios";

export const generateCategoryReport = async () => {
  try {
    const response = await axios.get(
      `http://localhost:3000/report/report-category`,
      {
        withCredentials: true,
      }
    );

    return response.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Failed to generate report");
  }
};
