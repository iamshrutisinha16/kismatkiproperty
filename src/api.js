import axios from "axios";

const apiHost =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3002"
    : process.env.REACT_APP_API_BASE_URL ||
      "https://kismatkiproperty-backend.onrender.com";

const api = axios.create({
  baseURL: `${apiHost}/api`,
  timeout: 15000,
});

export default api;
