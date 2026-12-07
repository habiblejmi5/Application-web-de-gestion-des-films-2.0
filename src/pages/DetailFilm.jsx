import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import "./DetailFilm.css";
import { FilmContext } from "../context/FilmContext";

function DetailFilm() {
  const { id } = useParams();
  const { films } = useContext(FilmContext);

  const film = films.find((film) => film.id === Number(id));

  if (!film) {
    return (
      <section className="detail-film">
        <h2>Film introuvable !</h2>
        <Link className="retour-link" to="/films">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-film">
      <Link className="retour-link" to="/films">
        ← Retour à la liste
      </Link>
      <h2>{film.titre}</h2>
      <img src={film.affiche} alt={film.titre} />
      <p>Réalisateur : {film.realisateur}</p>
      <p>Genre : {film.genre}</p>
      <p>Année de sortie : {film.annee}</p>
      <p>Durée : {film.duree} minutes</p>
      <p>Note : {film.note} / 10</p>
      <Link className="btn-modifier" to={`/films/modifier/${film.id}`}>
        Modifier
      </Link>
    </section>
  );
}

export default DetailFilm;
