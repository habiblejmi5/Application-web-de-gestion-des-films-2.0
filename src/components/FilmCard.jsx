import { Link } from "react-router-dom";
import "./FilmCard.css";
import BoutonFavori from "./BoutonFavori";

function FilmCard({ film }) {
  return (
    <div className="card">
      <img src={film.affiche} alt={film.titre} />
      <h3>{film.titre}</h3>
      <p>Genre : {film.genre}</p>
      <p>Année : {film.annee}</p>
      <p>Note : {film.note} / 10</p>
      <BoutonFavori id={film.id} />
      <Link className="btn-details" to={`/films/${film.id}`}>
        Voir les détails
      </Link>
    </div>
  );
}

export default FilmCard;
