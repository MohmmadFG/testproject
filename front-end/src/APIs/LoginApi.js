import axios from "axios";

export const loginUser = async (email, password) => {
  const res = await axios.post(
    "http://localhost:3000/users/login",
    { email, password },
    { withCredentials: true }
  );
  return res.data;
};
