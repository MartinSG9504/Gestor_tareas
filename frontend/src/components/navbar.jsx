import { useAuth } from "../context/authContext.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-title">Task Manager</div>

      <div className="navbar-right">
        <span className="navbar-user">
          {user?.name || "Usuario"}
        </span>

        <button
          className="navbar-logout"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
