import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

export default function PrivateRoute({ children }) {
  const { isAuth, loading } = useAuth();

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
