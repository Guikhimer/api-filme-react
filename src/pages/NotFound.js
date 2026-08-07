import { Link } from "react-router-dom";
export default function NotFound() { return <div className="page"><div className="empty-state"><h2>Página não encontrada</h2><p>Este endereço não faz parte do catálogo.</p><Link className="button button-primary" to="/">Voltar ao início</Link></div></div>; }
