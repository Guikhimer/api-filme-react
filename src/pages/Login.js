import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" }); const [error, setError] = useState("");
  const submit = (event) => { event.preventDefault(); try { login(form); navigate(location.state?.from || "/"); } catch (authError) { setError(authError.message); } };
  return <div className="auth-page"><section className="auth-card"><h1>Boas-vindas</h1><p>Entre para salvar títulos e participar das conversas.</p><form className="auth-form" onSubmit={submit}><label>E-mail<input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Senha<input type="password" required minLength="6" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>{error && <p className="form-error">{error}</p>}<button className="button button-primary">Entrar</button></form><p className="auth-footer">Ainda não tem conta? <Link to="/register">Cadastre-se</Link></p></section></div>;
}
