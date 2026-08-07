import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";

const LibraryContext = createContext(null);
const keyFor = (userId, item) => `cineverse_${item}_${userId}`;
const COMMENTS_KEY = "cineverse_comments";

export function LibraryProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [comments, setComments] = useState({});

  useEffect(() => {
    setComments(JSON.parse(localStorage.getItem(COMMENTS_KEY) || "{}"));
    if (!user) { setFavorites([]); return; }
    setFavorites(JSON.parse(localStorage.getItem(keyFor(user.id, "favorites")) || "[]"));
  }, [user]);

  const persistFavorites = useCallback((next) => { setFavorites(next); localStorage.setItem(keyFor(user.id, "favorites"), JSON.stringify(next)); }, [user]);
  const toggleFavorite = useCallback((movie) => {
    if (!user) return false;
    const exists = favorites.some((item) => item.id === movie.id);
    persistFavorites(exists ? favorites.filter((item) => item.id !== movie.id) : [...favorites, movie]);
    return true;
  }, [favorites, persistFavorites, user]);
  const addComment = useCallback((movieId, text) => {
    if (!user || !text.trim()) return;
    const next = { ...comments, [movieId]: [...(comments[movieId] || []), { id: crypto.randomUUID(), author: user.name, text: text.trim(), createdAt: new Date().toISOString() }] };
    setComments(next); localStorage.setItem(COMMENTS_KEY, JSON.stringify(next));
  }, [comments, user]);
  const value = useMemo(() => ({ favorites, isFavorite: (id) => favorites.some((movie) => movie.id === id), toggleFavorite, comments, addComment }), [favorites, comments, toggleFavorite, addComment]);
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export const useLibrary = () => useContext(LibraryContext);
