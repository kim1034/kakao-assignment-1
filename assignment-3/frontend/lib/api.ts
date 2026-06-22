import axios from "axios";

export const backendApi = axios.create({
  baseURL: process.env.BACKEND_URL,
});

export const browserApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
});
