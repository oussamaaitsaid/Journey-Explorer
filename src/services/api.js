import axios from "axios";

const api = axios.create({
  baseURL: "http://10.45.171.1:5000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default api;
