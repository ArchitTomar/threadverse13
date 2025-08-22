import axios from "axios";

const API_URL = "http://localhost:8080/api";  // Backend base URL

const register = async (name, email, password) => {
  // Custom registration (add backend endpoint if needed)
  return axios.post(`${API_URL}/auth/register`, { name, email, password });
};

const login = async (email, password) => {
  // Custom login (add backend endpoint if needed)
  return axios.post(`${API_URL}/auth/login`, { email, password }).then((response) => {
    if (response.data.accessToken) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
  });
};

const logout = () => {
  localStorage.removeItem("user");
  window.location.reload();
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

// New: Fetch user info after OAuth login
const fetchUserAfterOAuth = async () => {
  try {
    const response = await axios.get(`${API_URL}/user`, { withCredentials: true });
    localStorage.setItem("user", JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
};

export default {
  register,
  login,
  logout,
  getCurrentUser,
  fetchUserAfterOAuth,
};