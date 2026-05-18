import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ADD TOKEN AUTOMATICALLY
API.interceptors.request.use((req) => {

  const token = localStorage.getItem("token");

  if (token) {

    req.headers.Authorization =
      `Bearer ${token}`;

  }

  return req;
});

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const registerUser = (data) =>
  API.post("/auth/register", data);

// PROTECTED API
export const getProfile = () =>
  API.get("/auth/profile");