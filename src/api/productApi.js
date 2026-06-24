import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:5000"
    : "https://codevector-backend-xnff.onrender.com");

export const getProducts = async (params) => {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );

  const res = await axios.get(`${API}/products`, {
    params: cleanParams,
  });

  if (!res.data?.success) {
    throw new Error(res.data?.message || "Failed to fetch products");
  }

  return res.data;
};
