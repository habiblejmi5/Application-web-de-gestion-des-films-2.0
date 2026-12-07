import "./FilmCard.css";

function FilmCard({ film }) {
  return (
    <div className="card">
      <img src={film.affiche} alt={film.titre} />
      <h3>{film.titre}</h3>
      <p>Genre : {film.genre}</p>
      <p>Année : {film.annee}</p>
      <p>Note : {film.note} / 10</p>
      <button>Voir les détails</button>
    </div>
  );
}

export default FilmCard;
