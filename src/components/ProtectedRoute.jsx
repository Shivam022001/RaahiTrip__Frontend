import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

const getUserRoles = (user) => {
  if (!user) return [];
  const raw = Array.isArray(user.roles)
    ? user.roles
    : user.role
    ? [user.role]
    : [];
  return raw.map((r) => String(r).toLowerCase());
};

const getDefaultRedirect = (roles) => {
  if (roles.includes("propertyowner") || roles.includes("vendor")) {
    return "/vendor/dashboard";
  }
  if (roles.includes("customer") || roles.includes("user")) {
    return "/customer/dashboard";
  }
  return "/";
};

const ProtectedRoute = ({ children, allowedRoles }) => {
  const location = useLocation();
  const { isAuthenticated, token, user } = useAppSelector(
    (state) => state.auth
  );

  if (!isAuthenticated || !token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles?.length) {
    const userRoles = getUserRoles(user);
    const normalizedAllowed = allowedRoles.map((r) => r.toLowerCase());
    const hasAccess = userRoles.some((role) =>
      normalizedAllowed.includes(role)
    );

    if (!hasAccess) {
      return <Navigate to={getDefaultRedirect(userRoles)} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
