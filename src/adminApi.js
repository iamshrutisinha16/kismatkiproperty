import axios from "axios";

const apiHost =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3002"
    : process.env.REACT_APP_API_BASE_URL ||
      "https://kismatkiproperty-backend.onrender.com";

const adminApi = axios.create({
  baseURL: `${apiHost}/api`,
  timeout: 15000,
});

adminApi.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config && error.config.url;
    if (
      error.response &&
      error.response.status === 401 &&
      requestUrl !== "/admin/login"
    ) {
      sessionStorage.removeItem("adminToken");
      window.location.assign("/admin/login");
    }
    return Promise.reject(error);
  }
);

export default adminApi;
