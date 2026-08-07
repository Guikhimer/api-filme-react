import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { imageUrl, tmdb } from "../services/tmdb";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";
import "../components/MovieCard.css";
import "./Home.css";

const genreNames = { 28: "Ação", 35: "Comédia", 18: "Drama", 27: "Terror", 878: "Ficção científica" };

export default function Home() {
  const [params] = useSearchParams();
  const genre = params.get("genre");
  const search = params.get("search");
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    const load = async () => {
      try {
        if (search) { const data = await tmdb.search(search); if (active) setResults(data.results || []); }
        else if (genre) { const data = await tmdb.discoverByGenre(genre); if (active) setResults(data.results || []); }
        else { const [popularData, topRatedData] = await Promise.all([tmdb.popular(), tmdb.topRated()]); if (active) { setPopular(popularData.results || []); setTopRated(topRatedData.results || []); } }
      } catch (requestError) { if (active) setError(requestError.message); }
      finally { if (active) setLoading(false); }
    };
    load(); return () => { active = false; };
  }, [genre, search]);

  if (loading) return <div className="page"><Loading label="Carregando o catálogo..." /></div>;
  if (error) return <div className="page"><div className="notice">{error} Verifique a variável <code>REACT_APP_KEY</code> no arquivo .env e reinicie o servidor.</div></div>;
  if (search || genre) return <div className="page"><div className="page-heading"><h1>{search ? `Resultados para “${search}”` : genreNames[genre]}</h1><p>{results.length} filmes encontrados</p></div>{results.length ? <div className="movie-grid">{results.map((movie) => <MovieCard movie={movie} key={movie.id} />)}</div> : <div className="empty-state"><h2>Nenhum filme encontrado</h2><p>Tente uma busca ou categoria diferente.</p></div>}</div>;

  const featured = popular[0];
  return <div className="page home-page">
    {featured && <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,13,23,.98) 0%, rgba(9,13,23,.64) 48%, rgba(9,13,23,.12) 100%), url(${imageUrl(featured.backdrop_path, "original")})` }}><div className="hero-content"><p className="eyebrow">EM DESTAQUE</p><h1>{featured.title}</h1><p>{featured.overview}</p><Link className="button button-primary" to={`/movie/${featured.id}`}>▶ Saiba mais</Link></div></section>}
    <section className="section"><h2 className="section-title">Populares agora</h2><div className="movie-grid">{popular.slice(1, 7).map((movie) => <MovieCard movie={movie} key={movie.id} />)}</div></section>
    <section className="section"><h2 className="section-title">Melhores avaliados</h2><div className="movie-grid">{topRated.slice(0, 6).map((movie) => <MovieCard movie={movie} key={movie.id} />)}</div></section>
  </div>;
}
