import { Navigate } from "react-router"

export default function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"
  return isAuthenticated ? children : <Navigate to="/login" />
}