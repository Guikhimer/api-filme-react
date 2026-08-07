import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

const categories = [
  ["28", "Ação"], ["35", "Comédia"], ["18", "Drama"], ["27", "Terror"], ["878", "Ficção científica"],
];

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState(params.get("search") || "");
  const debouncedTerm = useDebounce(term);

  // Navega depois da pausa na digitação, sem forçar busca em outras páginas.
  useEffect(() => {
    if (window.location.pathname !== "/" || debouncedTerm === (params.get("search") || "")) return;
    const next = new URLSearchParams(params);
    if (debouncedTerm.trim()) next.set("search", debouncedTerm.trim()); else next.delete("search");
    next.delete("genre");
    setParams(next);
  }, [debouncedTerm, params, setParams]);

  const selectGenre = (id) => { setTerm(""); navigate(`/?genre=${id}`); };
  return (
    <header className="header">
      <Link className="brand" to="/">Cine<span>Verse</span></Link>
      <nav className="categories" aria-label="Categorias">
        {categories.map(([id, label]) => <button key={id} onClick={() => selectGenre(id)}>{label}</button>)}
      </nav>
      <div className="header-actions">
        <label className="search"><span aria-hidden="true">⌕</span><input value={term} onChange={(event) => { setTerm(event.target.value); if (window.location.pathname !== "/") navigate("/"); }} placeholder="Buscar filmes" aria-label="Buscar filmes" /></label>
        {user ? <><NavLink className="nav-link" to="/my-list">Minha lista</NavLink><button className="user-button" title="Sair" onClick={logout}>{user.name.charAt(0).toUpperCase()}</button></> : <Link className="login-link" to="/login">Entrar</Link>}
      </div>
    </header>
  );
}
