import { useContext, useState } from "react";
import "./Films.css";
import FilmCard from "../components/FilmCard";
import { FilmContext } from "../context/FilmContext";

function Films() {
  const { films } = useContext(FilmContext);
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("");

  const filmsFiltres = films.filter(
    (film) =>
      film.titre.toLowerCase().includes(recherche.toLowerCase()) &&
      (genre === "" || film.genre === genre),
  );

  return (
    <section className="films">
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
    </section>
  );
}

export default Films;
