import axios from "axios";

const API_URL = "http://localhost:3000/product/variations";

export const fetchAllVariants = async () => {
  const res = await axios.get(`${API_URL}`);
  return res.data;
};
