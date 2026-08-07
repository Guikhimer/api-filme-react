import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "cineverse_users";
const SESSION_KEY = "cineverse_session";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) setUser(JSON.parse(session));
  }, []);

  const register = ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (users.some((registeredUser) => registeredUser.email === email.toLowerCase())) {
      throw new Error("Já existe uma conta com este e-mail.");
    }
    const newUser = { id: crypto.randomUUID(), name, email: email.toLowerCase(), password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const session = { id: newUser.id, name: newUser.name, email: newUser.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const account = users.find((registeredUser) => registeredUser.email === email.toLowerCase() && registeredUser.password === password);
    if (!account) throw new Error("E-mail ou senha inválidos.");
    const session = { id: account.id, name: account.name, email: account.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  };

  const logout = () => { localStorage.removeItem(SESSION_KEY); setUser(null); };
  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
