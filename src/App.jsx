import { useState } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import FilmCard from "./components/FilmCard";
import { initialFilms } from "./data/films";

function App() {
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("");

  const filmsFiltres = initialFilms.filter(
    (film) =>
      film.titre.toLowerCase().includes(recherche.toLowerCase()) &&
      (genre === "" || film.genre === genre),
  );

  return (
    <div className="app">
      <Header />
      <Navbar />
      <main>
        <h2>Liste des films</h2>

        <div className="filtres">
          <input
            type="text"
            placeholder="Rechercher un film par titre"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">Tous les genres</option>
            <option value="Action">Action</option>
            <option value="Animation">Animation</option>
            <option value="Comédie">Comédie</option>
            <option value="Comédie musicale">Comédie musicale</option>
            <option value="Drame">Drame</option>
            <option value="Fantastique">Fantastique</option>
            <option value="Horreur">Horreur</option>
            <option value="Policier">Policier</option>
            <option value="Science-fiction">Science-fiction</option>
            <option value="Thriller">Thriller</option>
          </select>
        </div>

        <div className="liste-films">
          {filmsFiltres.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>

        {filmsFiltres.length === 0 && <p>Aucun film trouvé.</p>}
      </main>
      <Footer />
    </div>
  );
}

export default App;
