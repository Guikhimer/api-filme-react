import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLibrary } from "../context/LibraryContext";
import MovieCard from "../components/MovieCard";
import "../components/MovieCard.css";

export default function MyList() {
  const { user } = useAuth(); const { favorites } = useLibrary();
  if (!user) return <Navigate to="/login" replace />;
  const share = async () => {
    const titles = favorites.map((movie) => movie.title).join(", ");
    const shareData = { title: `Lista de ${user.name} — CineVerse`, text: titles ? `Minha lista de filmes: ${titles}` : "Minha lista de filmes no CineVerse." };
    if (navigator.share) { await navigator.share(shareData); } else { await navigator.clipboard.writeText(shareData.text); window.alert("Lista copiada para a área de transferência."); }
  };
  return <div className="page"><div className="page-heading"><h1>Minha lista</h1><p>Olá, {user.name}. Seus filmes salvos ficam aqui.</p></div><button className="button button-secondary" disabled={!favorites.length} onClick={share}>↗ Compartilhar lista</button><section className="section">{favorites.length ? <div className="movie-grid">{favorites.map((movie) => <MovieCard movie={movie} key={movie.id} />)}</div> : <div className="empty-state"><h2>Sua lista ainda está vazia</h2><p>Salve os filmes que quer ver depois para encontrá-los aqui.</p><Link className="button button-primary" to="/">Explorar catálogo</Link></div>}</section></div>;
}
