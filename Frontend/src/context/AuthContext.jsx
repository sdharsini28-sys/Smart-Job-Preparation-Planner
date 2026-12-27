
import {
  createContext,
  useContext,
  useState,
} from "react";

import {
  login as loginUser,
  register as registerUser,
  logout as logoutUser,
  isAuthenticated as checkAuthentication,
  getCurrentUser,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [isAuthenticated, setIsAuthenticated] = useState(
    checkAuthentication()
  );

  const [user, setUser] = useState(getCurrentUser());

  // Login using Spring Boot backend
  const login = async (email, password) => {
    const response = await loginUser(email, password);

    setIsAuthenticated(true);
    setUser(getCurrentUser());

    return response;
  };

  // Register using Spring Boot backend
  const register = async (userData) => {
    const response = await registerUser(userData);

    if (response?.token) {
      setIsAuthenticated(true);
      setUser(getCurrentUser());
    }

    return response;
  };

  // Logout
  const logout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoggedIn: isAuthenticated,
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
