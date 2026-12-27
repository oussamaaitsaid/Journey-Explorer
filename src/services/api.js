import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.11.106:5000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default api;
