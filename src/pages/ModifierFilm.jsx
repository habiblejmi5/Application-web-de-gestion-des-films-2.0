import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import FilmForm from "../components/FilmForm";
import { FilmContext } from "../context/FilmContext";

function ModifierFilm() {
  const { id } = useParams();
  const { films, loading, error, modifierFilm } = useContext(FilmContext);
  const navigate = useNavigate();

  const film = films.find((film) => film.id === Number(id));

  async function handleModifier(filmModifie) {
    try {
      await modifierFilm(film.id, filmModifie);
      navigate(`/films/${film.id}`);
    } catch (err) {
      console.error(err.message);
    }
  }

  if (loading) {
    return <p className="message">Chargement des films...</p>;
  }

  if (error) {
    return <p className="message-erreur">Erreur : {error}</p>;
  }

  if (!film) {
    return (
      <section className="modifier-film">
        <h2>Film introuvable !</h2>
        <Link className="retour-link" to="/films">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="modifier-film">
      <FilmForm filmAModifier={film} onModifierFilm={handleModifier} />
    </section>
  );
}

export default ModifierFilm;
