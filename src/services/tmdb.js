const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.REACT_APP_KEY;

const request = async (path, params = {}) => {
  if (!API_KEY) throw new Error("Chave do TMDB não configurada.");

  const query = new URLSearchParams({
    api_key: API_KEY,
    language: "pt-BR",
    ...params,
  });
  const response = await fetch(`${BASE_URL}${path}?${query}`);
  if (!response.ok) throw new Error("Não foi possível carregar os filmes agora.");
  return response.json();
};

export const imageUrl = (path, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : "https://placehold.co/500x750/172033/ffffff?text=Sem+imagem";

export const tmdb = {
  popular: () => request("/movie/popular"),
  topRated: () => request("/movie/top_rated"),
  discoverByGenre: (genreId) => request("/discover/movie", { with_genres: genreId, sort_by: "popularity.desc" }),
  search: (query) => request("/search/movie", { query }),
  movie: (id) => request(`/movie/${id}`, { append_to_response: "videos" }),
};
