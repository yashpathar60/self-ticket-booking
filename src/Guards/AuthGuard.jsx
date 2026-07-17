import { Navigate } from "react-router-dom";

const AuthGuard = ({
  children,
  requiredAuth = true,
  allowedRoles = [],
  redirect = "/login",
}) => {
  const authData = JSON.parse(localStorage.getItem("authData"));

  const isAuthenticated = !!authData;
  const userRole = authData?.role;

  // ❌ User logged in but trying to access login page
  if (!requiredAuth && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // ❌ Not logged in but page needs auth
  if (requiredAuth && !isAuthenticated) {
    return <Navigate to={redirect} replace />;
  }

  // ❌ Logged in but role not allowed
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  // ✅ All good
  return children;
};

export default AuthGuard;
