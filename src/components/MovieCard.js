import { Link } from "react-router-dom";
import { imageUrl } from "../services/tmdb";
import "./MovieCard.css";

export default function MovieCard({ movie }) {
  return <article className="movie-card"><Link to={`/movie/${movie.id}`}><img src={imageUrl(movie.poster_path)} alt={`Pôster de ${movie.title}`} loading="lazy" /><div className="movie-card-overlay"><span>★ {(movie.vote_average || 0).toFixed(1)}</span></div></Link><div className="movie-card-info"><h3 title={movie.title}>{movie.title}</h3><p>{movie.release_date?.slice(0, 4) || "Em breve"}</p><Link className="details-link" to={`/movie/${movie.id}`}>Saiba mais</Link></div></article>;
}
