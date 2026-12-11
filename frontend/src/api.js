import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:8080/api" });
api.interceptors.request.use((c) => {
  const token = localStorage.getItem("recallup_token");
  if (token) c.headers.Authorization = `Bearer ${token}`;
  return c;
});
export default api;
