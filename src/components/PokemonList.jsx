import React, { useState } from "react";
import { usePokemon } from "../hooks/usePokemon";
import PokemonCard from "./PokemonCard";
import "../styles/PokemonList.css";

const PokemonList = () => {
  const [pokemonNombre, setPokemonNombre] = useState("");

  const {
    pokemons,
    loading,
    error,
    offset,
    limit,
    totalCount,
    // pokemonNombre,
    siguientePagina,
    previaPagina,
    buscarPokemon,
  } = usePokemon();

  const currentPage = Math.floor(offset / limit) + 1;

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Cargando Pokémon...</p>
      </div>
    );
  }

  const pokemonBusqueda = (e) => {
    e.preventDefault();
    buscarPokemon(pokemonNombre);
  };
  if (totalCount === 0) {
    return (
      <div>
        <div className="search-container">
          <form className="search-box">
            <input
              type="text"
              value={pokemonNombre}
              onChange={(e) => setPokemonNombre(e.target.value)}
              placeholder="Busca un Pokémon por nombre..."
              className="search-input"
            />
            <button
              type="submit"
              onClick={pokemonBusqueda}
              className="search-button"
            >
              🔍 Buscar
            </button>
          </form>
        </div>
        <div className="error">{error}</div>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  const buscaquedaListPolkemon = (e) => {
    console.log("mensaje", pokemonNombre);
    e.preventDefault();
    buscarPokemon(pokemonNombre);
  };

  return (
    <div>
      <div className="search-container">
        <form onSubmit={buscaquedaListPolkemon} className="search-box">
          <input
            type="text"
            value={pokemonNombre}
            onChange={(e) => setPokemonNombre(e.target.value)}
            placeholder="Busca un Pokémon por nombre..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            🔍 Buscar
          </button>
        </form>
      </div>
      <div className="pokemon-list">
        <div className="list-controls">
          <button
            onClick={previaPagina}
            disabled={offset === 0}
            className="nav-button"
          >
            ← Anterior
          </button>

          <span className="page-info">
            Página {currentPage} - Mostrando {pokemons.length} Pokémon
          </span>

          <button onClick={siguientePagina} className="nav-button">
            Siguiente →
          </button>
        </div>

        <div className="pokemon-grid">
          {pokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>

        <div className="list-controls">
          <button
            onClick={previaPagina}
            disabled={offset === 0}
            className="nav-button"
          >
            ← Anterior
          </button>

          <span className="page-info">Página {currentPage}</span>

          <button onClick={siguientePagina} className="nav-button">
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PokemonList;
