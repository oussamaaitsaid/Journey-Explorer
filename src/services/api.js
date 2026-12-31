import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.11.113:5000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

export default api;
