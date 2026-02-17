import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar.jsx";
import "../styles/layout.css";

export default function ProtectedLayout() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}
