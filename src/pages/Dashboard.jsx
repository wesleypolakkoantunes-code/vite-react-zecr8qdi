import { useEffect, useState } from "react";

export default function Dashboard() {
  const [matches, setMatches] = useState([
    { home: "Brasil", away: "França" },
    { home: "Argentina", away: "Espanha" }
  ]);

  return (
    <div className="container">
      <h1>Jogos da Copa 2026</h1>

      {matches.map((m, i) => (
        <div key={i} className="card">
          <h3>{m.home} x {m.away}</h3>

          <input placeholder="Casa" />
          <input placeholder="Visitante" />

          <button>Salvar Palpite</button>
        </div>
      ))}
    </div>
  );
}