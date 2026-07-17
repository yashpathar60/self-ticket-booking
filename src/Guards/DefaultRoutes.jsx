import { Navigate } from "react-router-dom";

const DefaultRoute = () => {
  let authData = null;

  try {
    const storedData = localStorage.getItem("authData");
    if (storedData) {
      authData = JSON.parse(storedData);
    }
  } catch (error) {
    console.error("Invalid authData in localStorage");
    localStorage.removeItem("authData");
  }

  // Not logged in
  if (!authData) {
    return <Navigate to="/login" replace />;
  }

  // Role based redirect
  if (authData.role === "ADMIN") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (authData.role === "USER") {
    return <Navigate to="/user/dashboard" replace />;
  }

  // fallback
  return <Navigate to="/login" replace />;
};

export default DefaultRoute;
