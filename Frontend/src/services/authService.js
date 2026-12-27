
import api from "./api";

// Register a new user
export const register = async (userData) => {
  const response = await api("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

  if (response?.token) {
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify({
      userId: response.userId,
      fullName: response.fullName,
      email: response.email,
      role: response.role,
    }));
  }

  return response;
};

// Login existing user
export const login = async (email, password) => {
  const response = await api("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (response?.token) {
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify({
      userId: response.userId,
      fullName: response.fullName,
      email: response.email,
      role: response.role,
    }));
  }

  return response;
};

// Logout user
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Check authentication
export const isAuthenticated = () => {
  return Boolean(localStorage.getItem("token"));
};

// Get logged-in user
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
};
