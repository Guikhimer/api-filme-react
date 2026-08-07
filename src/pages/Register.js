import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" }); const [error, setError] = useState("");
  const submit = (event) => { event.preventDefault(); if (form.password !== form.confirmPassword) { setError("As senhas não coincidem."); return; } try { register(form); navigate("/"); } catch (authError) { setError(authError.message); } };
  return <div className="auth-page"><section className="auth-card"><h1>Crie sua conta</h1><p>Organize a sua própria lista de filmes.</p><form className="auth-form" onSubmit={submit}><label>Nome<input required minLength="2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>E-mail<input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Senha<input type="password" required minLength="6" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label><label>Confirmar senha<input type="password" required minLength="6" autoComplete="new-password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} /></label>{error && <p className="form-error">{error}</p>}<button className="button button-primary">Criar conta</button></form><p className="auth-footer">Já possui conta? <Link to="/login">Entrar</Link></p></section></div>;
}
