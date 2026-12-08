import { useContext, useState } from "react";
import "./Films.css";
import FilmCard from "../components/FilmCard";
import { FilmContext } from "../context/FilmContext";
import { genres } from "../data/genres";

function Films() {
  const { films, loading, error } = useContext(FilmContext);
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("");

  const filmsFiltres = films.filter(
    (film) =>
      film.titre.toLowerCase().includes(recherche.toLowerCase()) &&
      (genre === "" || film.genre === genre),
  );

  if (loading) {
    return <p className="message">Chargement des films...</p>;
  }

  if (error) {
    return <p className="message-erreur">Erreur : {error}</p>;
  }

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
          {genres.map((nomGenre) => (
            <option key={nomGenre} value={nomGenre}>
              {nomGenre}
            </option>
          ))}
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
