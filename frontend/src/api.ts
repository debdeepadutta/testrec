// frontend/src/api.ts
import axios from "axios";

// Base axios instance pointing to backend
const API = axios.create({
  baseURL: "http://localhost:5000", // backend URL
});

export const login = async (email: string, password: string) => {
  try {
    const res = await API.post("/api/login", { email, password });
    return res.data; // token + user info
  } catch (err: any) {
    console.error("Login error:", err.response?.data || err.message);
    throw err;
  }
};

export default API;
