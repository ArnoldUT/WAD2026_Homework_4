import axios from "axios";

// Create an Axios instance for communicating with the backend
const api = axios.create({
  // Base URL for all backend API requests
  baseURL: "http://localhost:3000/api",

  // Include cookies in requests for JWT authentication
  withCredentials: true,

  // Send data in JSON format
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
