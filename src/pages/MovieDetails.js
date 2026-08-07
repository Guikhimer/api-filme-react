import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { imageUrl, tmdb } from "../services/tmdb";
import { useAuth } from "../context/AuthContext";
import { useLibrary } from "../context/LibraryContext";
import Loading from "../components/Loading";
import "./MovieDetails.css";

export default function MovieDetails() {
  const { id } = useParams(); const navigate = useNavigate(); const { user } = useAuth(); const { isFavorite, toggleFavorite, comments, addComment } = useLibrary();
  const [movie, setMovie] = useState(null); const [error, setError] = useState(""); const [text, setText] = useState("");
  useEffect(() => { let active = true; tmdb.movie(id).then((data) => active && setMovie(data)).catch((err) => active && setError(err.message)); return () => { active = false; }; }, [id]);
  if (error) return <div className="page"><div className="notice">{error}</div><Link className="button button-secondary" to="/">Voltar ao início</Link></div>;
  if (!movie) return <div className="page"><Loading label="Carregando detalhes do filme..." /></div>;
  const trailer = movie.videos?.results?.find((video) => video.site === "YouTube" && (video.type === "Trailer" || video.type === "Teaser"));
  const movieComments = comments[movie.id] || [];
  const save = () => { if (!user) { navigate("/login", { state: { from: `/movie/${id}` } }); return; } toggleFavorite(movie); };
  return <div className="movie-detail"><div className="detail-backdrop" style={{ backgroundImage: `linear-gradient(rgba(9,13,23,.7), var(--bg)), url(${imageUrl(movie.backdrop_path, "original")})` }} /><div className="page detail-content"><Link className="back-link" to="/">← Voltar ao catálogo</Link><section className="detail-summary"><img className="detail-poster" src={imageUrl(movie.poster_path)} alt={`Pôster de ${movie.title}`} /><div><p className="eyebrow">FILME</p><h1>{movie.title}</h1><div className="metadata"><span>★ {movie.vote_average?.toFixed(1)}</span><span>{movie.release_date?.slice(0, 4)}</span><span>{movie.runtime ? `${movie.runtime} min` : ""}</span></div><p className="overview">{movie.overview || "Sinopse não disponível."}</p><div className="genres">{movie.genres?.map((genre) => <span key={genre.id}>{genre.name}</span>)}</div><button className={`button ${isFavorite(movie.id) ? "button-secondary" : "button-primary"}`} onClick={save}>{isFavorite(movie.id) ? "✓ Na minha lista" : "+ Salvar na minha lista"}</button></div></section><section className="player-section"><h2>Assistir</h2>{trailer ? <iframe title={`Trailer de ${movie.title}`} src={`https://www.youtube-nocookie.com/embed/${trailer.key}`} allowFullScreen /> : <div className="player-empty">Trailer indisponível para este título.</div>}</section><section className="comments-section"><h2>Comentários</h2>{user ? <form className="comment-form" onSubmit={(event) => { event.preventDefault(); addComment(movie.id, text); setText(""); }}><textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Compartilhe a sua opinião..." maxLength="500" required /><button className="button button-primary">Publicar</button></form> : <p className="login-prompt">Faça <Link to="/login">login</Link> para escrever um comentário.</p>}<div className="comment-list">{movieComments.length ? movieComments.map((comment) => <article className="comment" key={comment.id}><strong>{comment.author}</strong><time>{new Date(comment.createdAt).toLocaleDateString("pt-BR")}</time><p>{comment.text}</p></article>) : <p className="muted">Ainda não há comentários. Seja o primeiro!</p>}</div></section></div></div>;
}
