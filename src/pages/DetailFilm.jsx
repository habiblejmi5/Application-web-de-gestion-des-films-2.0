import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./DetailFilm.css";
import BoutonFavori from "../components/BoutonFavori";
import { FilmContext } from "../context/FilmContext";
import { FavorisContext } from "../context/FavorisContext";

function DetailFilm() {
  const { id } = useParams();
  const { films, loading, error, supprimerFilm } = useContext(FilmContext);
  const { favoris, basculerFavori } = useContext(FavorisContext);
  const navigate = useNavigate();

  const film = films.find((film) => film.id === Number(id));

  async function handleSupprimer() {
    if (!window.confirm("Voulez-vous vraiment supprimer ce film ?")) {
      return;
    }

    try {
      await supprimerFilm(film.id);
      if (favoris.includes(film.id)) {
        basculerFavori(film.id);
      }
      navigate("/films");
    } catch (err) {
      console.error(err.message);
    }
  }

  if (loading) {
return <p className="message">Chargement des films...</p>;  }

  if (error) {
    return <p className="message-erreur">Erreur : {error}</p>;
  }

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
      <BoutonFavori id={film.id} />
      <Link className="btn-modifier" to={`/films/modifier/${film.id}`}>
        Modifier
      </Link>
      <button className="btn-supprimer" onClick={handleSupprimer}>
        Supprimer
      </button>
    </section>
  );
}

export default DetailFilm;
