import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Usage:
 * <PrivateRoute allowedRoles={['admin','superadmin']}>
 *   <YourPage />
 * </PrivateRoute>
 */
export default function PrivateRoute({ allowedRoles = [], children }) {
  const role = localStorage.getItem("role"); // ex. "admin" | "user" | "saisie" | "peda" | "spa" | "superadmin"

  // Pas connecté => redirection vers /auth
  if (!role) return <Navigate to="/auth" replace />;

  // Rôle non autorisé
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
