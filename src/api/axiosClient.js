// axiosClient.js
// Central place for axios configuration

import axios from "axios";

// Create axios instance
const axiosClient = axios.create({
  baseURL: "/", // root path
  headers: {
    "Content-Type": "application/json"
  }
});

export default axiosClient;
