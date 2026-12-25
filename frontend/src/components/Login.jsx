import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/login", form);
      localStorage.setItem("token", response.data.token);
      setMessage(`Welcome back, ${response.data.user.name}! You are logged in.`);
      setForm({ email: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-card">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input id="login-email" name="email" type="email" value={form.email} onChange={handleChange} required />

        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" value={form.password} onChange={handleChange} required />

        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      </form>
      {message && <p className="success" role="status">{message}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <p>New here? <Link to="/register">Create an account</Link></p>
    </section>
  );
}
