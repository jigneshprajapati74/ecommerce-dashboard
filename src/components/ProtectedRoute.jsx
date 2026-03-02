import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const expiry = localStorage.getItem("sessionExpiry");

  if (!expiry || Date.now() > expiry) {
    localStorage.removeItem("sessionExpiry");
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;