import { useState } from "react";
import { loginUser } from "../APIs/LoginApi";

export default function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginUser(email, password);
      setData(response);
      setLoading(false);
      console.log("rresonse:", response);
      return response;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  };

  return { login, loading, error, data };
}
