import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      const response = await api.post("/api/auth/register", form);
      setMessage(`Welcome, ${response.data.user.name}! Your account was created.`);
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-card">
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} required minLength="2" />

        <label htmlFor="register-email">Email</label>
        <input id="register-email" name="email" type="email" value={form.email} onChange={handleChange} required />

        <label htmlFor="register-password">Password</label>
        <input id="register-password" name="password" type="password" value={form.password} onChange={handleChange} required minLength="8" />

        <button type="submit" disabled={loading}>{loading ? "Creating account..." : "Register"}</button>
      </form>
      {message && <p className="success" role="status">{message}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <p>Already registered? <Link to="/login">Login</Link></p>
    </section>
  );
}
