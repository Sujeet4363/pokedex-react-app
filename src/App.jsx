import { useEffect, useState } from "react";
import "./App.css";

const API_BASE_URL = "https://pokeapi.co/api/v2";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [listLoading, setListLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPokemonList();
  }, []);

  async function fetchPokemonList() {
    try {
      setListLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/pokemon?limit=20`);

      if (!response.ok) {
        throw new Error("Failed to fetch Pokémon list");
      }

      const data = await response.json();
      setPokemonList(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setListLoading(false);
    }
  }

  async function fetchPokemonDetails(name) {
    try {
      setDetailLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/pokemon/${name}`);

      if (!response.ok) {
        throw new Error("Failed to fetch Pokémon details");
      }

      const data = await response.json();
      setSelectedPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setDetailLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Pokédex UI</h1>
        <p>React + PokeAPI + Docker + Nginx + HTTPS</p>
      </header>

      {error && <div className="error">Error: {error}</div>}

      <main className="container">
        <section className="pokemon-list">
          <h2>Pokémon List</h2>

          {listLoading ? (
            <p className="loading">Loading Pokémon...</p>
          ) : (
            <div className="list-grid">
              {pokemonList.map((pokemon) => (
                <button
                  key={pokemon.name}
                  className="pokemon-button"
                  onClick={() => fetchPokemonDetails(pokemon.name)}
                >
                  {pokemon.name}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="pokemon-details">
          <h2>Pokémon Details</h2>

          {detailLoading && <p className="loading">Loading details...</p>}

          {!detailLoading && !selectedPokemon && (
            <p className="empty">Click any Pokémon to view details.</p>
          )}

          {!detailLoading && selectedPokemon && (
            <div className="card">
              <h3>
                {selectedPokemon.name} #{selectedPokemon.id}
              </h3>

              <img
                src={selectedPokemon.sprites.front_default}
                alt={selectedPokemon.name}
                className="sprite"
              />

              <div className="info-block">
                <h4>Types</h4>
                <div className="tags">
                  {selectedPokemon.types.map((item) => (
                    <span key={item.type.name}>{item.type.name}</span>
                  ))}
                </div>
              </div>

              <div className="info-block">
                <h4>Abilities</h4>
                <ul>
                  {selectedPokemon.abilities.map((item) => (
                    <li key={item.ability.name}>{item.ability.name}</li>
                  ))}
                </ul>
              </div>

              <div className="info-block">
                <h4>Base Stats</h4>
                {selectedPokemon.stats.map((item) => (
                  <div key={item.stat.name} className="stat-row">
                    <span>{item.stat.name}</span>
                    <strong>{item.base_stat}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
