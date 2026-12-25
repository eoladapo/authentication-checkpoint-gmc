import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import "./styles.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="topbar">
        <Link to="/register">Auth Checkpoint</Link>
        <nav>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
