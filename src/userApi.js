import axios from "axios";

const apiHost =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3002"
    : process.env.REACT_APP_API_BASE_URL ||
      "https://kismatkiproperty-backend.onrender.com";

const userApi = axios.create({
  baseURL: `${apiHost}/api`,
  timeout: 15000,
});

userApi.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("userToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

userApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config && error.config.url;
    if (
      error.response &&
      error.response.status === 401 &&
      requestUrl !== "/users/login" &&
      requestUrl !== "/users/signup" &&
      requestUrl !== "/users/logout"
    ) {
      sessionStorage.removeItem("userToken");
      sessionStorage.removeItem("userEmail");
      sessionStorage.removeItem("userName");
      window.dispatchEvent(new Event("user-auth-change"));
      const returnTo = `${window.location.pathname}${window.location.hash}`;
      window.location.assign(`/login?returnTo=${encodeURIComponent(returnTo)}`);
    }
    return Promise.reject(error);
  }
);

export default userApi;
