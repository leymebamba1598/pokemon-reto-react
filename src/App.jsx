import React from "react";
import PokemonList from "./components/PokemonList";
import "./styles/App.css";

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1 className="title">Pokédex react</h1>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <PokemonList />
        </div>
      </main>

    </div>
  );
}

export default App;
