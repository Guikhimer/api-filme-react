export default function Loading({ label = "Carregando..." }) { return <div className="empty-state"><div className="loading-spinner" /><p>{label}</p></div>; }
