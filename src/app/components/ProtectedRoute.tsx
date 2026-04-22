import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  allowedRoles: Array<'Student' | 'Council' | 'Faculty' | 'Admin'>;
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  // Wait for context to initialize if needed (if user isn't populated immediately from localStorage)
  // Assuming it is populated synchronously in AuthProvider from localStorage right now.
  
  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  // Check if role is allowed
  if (!allowedRoles.includes(user.role)) {
    // Redirect them to their own dashboard
    const ownDashboardPath = `/${user.role.toLowerCase()}/dashboard`;
    return <Navigate to={ownDashboardPath} replace />;
  }

  return <Outlet />;
}
