import axios from "axios";
import { getToken } from "../utils/token";

// const api = axios.create({
//   baseURL: "https://sapi2.jugglestreet.com",
// });

export const localApi = axios.create({
  baseURL: "https://localhost:7243",
});

localApi.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

localApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log("Unauthorized - Redirect to login");
    }
    return Promise.reject(error);
  },
);

export default localApi;
