import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import FilmForm from "../components/FilmForm";
import { FilmContext } from "../context/FilmContext";

function ModifierFilm() {
  const { id } = useParams();
  const { films, modifierFilm } = useContext(FilmContext);
  const navigate = useNavigate();

  const film = films.find((film) => film.id === Number(id));

  function handleModifier(filmModifie) {
    modifierFilm(film.id, filmModifie);
    navigate(`/films/${film.id}`);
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
