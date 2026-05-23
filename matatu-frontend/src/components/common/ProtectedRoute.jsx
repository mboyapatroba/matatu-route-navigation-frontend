import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Loader from "./Loader";

/**
 * ProtectedRoute — wraps routes that require authentication and optionally a specific role.
 * Props: children, requiredRole ('admin' | 'user')
 */
function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, isLoading, role } = useAuth();

  // Wait for auth state to load from localStorage
  if (isLoading) return <Loader fullPage text="Authenticating..." />;

  // Not logged in → redirect to login
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Logged in but wrong role → redirect to appropriate dashboard
  if (requiredRole && role !== requiredRole) {
    return (
      <Navigate
        to={role === "admin" ? "/admin/dashboard" : "/user/dashboard"}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
