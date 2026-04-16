import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  function signup(userData) {
    const navigate = useNavigate
    const existingUser = JSON.parse(localStorage.getItem("users")) || [];

    const alreadyUser = existingUser.find((u) => u.email === userData.email);

    if (alreadyUser) {
      alert("User Already Exist");
      navigate("/login")
      return;
    }

    const UpdateUser = [...existingUser, userData];
    localStorage.setItem("users", JSON.stringify(UpdateUser));

    setUser(userData);
    localStorage.setItem("currentUser", JSON.stringify(userData));
  }

  function login(email, password) {
    const storedUser = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = storedUser.find(
      (u) => u.email === email && u.password === password,
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return true;
    }
    return false;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("currentUser");
  }

  return (
    <AuthContext.Provider value={{ user, signup, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
};
