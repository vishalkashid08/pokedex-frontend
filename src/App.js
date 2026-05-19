import { useState } from "react";
import SearchBar from "./components/SearchBar";
import PokemonCard from "./components/PokemonCard";
import { fetchPokemon } from "./services/api";

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (name) => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchPokemon(name);
      setPokemon(data);

    } catch (err) {
      setError(err.message);
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Pokédex</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {pokemon && <PokemonCard data={pokemon} />}
    </div>
  );
}

export default App;