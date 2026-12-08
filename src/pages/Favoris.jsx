import { useContext } from "react";
import "./Films.css";
import FilmCard from "../components/FilmCard";
import { FilmContext } from "../context/FilmContext";
import { FavorisContext } from "../context/FavorisContext";

function Favoris() {
  const { films, loading, error } = useContext(FilmContext);
  const { favoris } = useContext(FavorisContext);

  const filmsFavoris = films.filter((film) => favoris.includes(film.id));

  if (loading) {
return <p className="message">Chargement des films...</p>;  }

  if (error) {
    return <p className="message-erreur">Erreur : {error}</p>;
  }

  return (
    <section className="favoris">
      <h2>Mes favoris</h2>

      <div className="liste-films">
        {filmsFavoris.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>

      {filmsFavoris.length === 0 && <p>Aucun film favori.</p>}
    </section>
  );
}

export default Favoris;
