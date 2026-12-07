import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import FilmForm from "../components/FilmForm";
import { FilmContext } from "../context/FilmContext";

function AjouterFilm() {
  const { ajouterFilm } = useContext(FilmContext);
  const navigate = useNavigate();

  async function handleAjouter(nouveauFilm) {
    try {
      await ajouterFilm(nouveauFilm);
      alert("Le film a été ajouté avec succès !");
      navigate("/films");
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <section className="ajouter-film">
      <FilmForm onAjouterFilm={handleAjouter} />
    </section>
  );
}

export default AjouterFilm;
