import React from "react";
import "../styles/PokemonCard.css";

const PokemonCard = ({ pokemon }) => {
  const formatearPrimeraLetra = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const padId = (id) => {
    return id.toString().padStart(3, "0");
  };

  const mostrarImagenError = (event) => {
    event.target.src = "/placeholder-pokemon.png";
  };

  const getTypeClass = () => {
    if (pokemon.types && pokemon.types.length > 0) {
      return `type-${pokemon.types[0].type.name}`;
    }
    return "type-normal";
  };

  return (
    <div className={`pokemon-card ${getTypeClass()}`}>
      <div className="card-header">
        <h3 className="pokemon-name">{formatearPrimeraLetra(pokemon.name)}</h3>
        <span className="pokemon-id">#{padId(pokemon.id)}</span>
      </div>

      <div className="card-image">
        <img
          src={pokemon.url_image || "/placeholder-pokemon.png"}
          alt={pokemon.name}
          className="pokemon-sprite"
          onError={mostrarImagenError}
        />
      </div>

      <div className="card-types">
        {pokemon.types.map((type) => (
          <span key={type.slot} className={`type-badge type-${type.type.name}`}>
            {type.type.name}
          </span>
        ))}
      </div>

      <div className="card-stats">
        <div className="stat">
          <span className="stat-label">Altura</span>
          <span className="stat-value">
            {(pokemon.height / 10).toFixed(1)} m
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Peso</span>
          <span className="stat-value">
            {(pokemon.weight / 10).toFixed(1)} kg
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">EXP</span>
          <span className="stat-value">{pokemon.base_experience}</span>
        </div>
      </div>

      <div className="card-abilities">
        <h4>Habilidades</h4>
        <div className="abilities">
          {pokemon.abilities.map((ability) => (
            <span key={ability.ability.name} className="ability-badge">
              {ability.ability.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
