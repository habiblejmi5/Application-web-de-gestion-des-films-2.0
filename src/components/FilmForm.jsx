import { useState } from "react";
import "./FilmForm.css";
import { genres } from "../data/genres";

function FilmForm({ onAjouterFilm, filmAModifier, onModifierFilm }) {
  const [titre, setTitre] = useState(filmAModifier?.titre || "");
  const [realisateur, setRealisateur] = useState(
    filmAModifier?.realisateur || "",
  );
  const [genre, setGenre] = useState(filmAModifier?.genre || "");
  const [annee, setAnnee] = useState(filmAModifier?.annee || "");
  const [duree, setDuree] = useState(filmAModifier?.duree || "");
  const [note, setNote] = useState(filmAModifier?.note ?? "");
  const [affiche, setAffiche] = useState(filmAModifier?.affiche || "");
  const [erreurs, setErreurs] = useState({});

  function estUrlValide(url) {
    try {
      const adresse = new URL(url);
      return adresse.protocol === "http:" || adresse.protocol === "https:";
    } catch {
      return false;
    }
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};
    const anneeActuelle = new Date().getFullYear();

    if (!titre.trim()) {
      nouvellesErreurs.titre = "Le titre est obligatoire";
    }

    if (!realisateur.trim()) {
      nouvellesErreurs.realisateur = "Le réalisateur est obligatoire";
    }

    if (!genre) {
      nouvellesErreurs.genre = "Le genre est obligatoire";
    }

    if (annee === "" || Number(annee) < 1888 || Number(annee) > anneeActuelle) {
      nouvellesErreurs.annee =
        "L'année doit être comprise entre 1888 et " + anneeActuelle;
    }

    if (duree === "" || Number(duree) <= 0) {
      nouvellesErreurs.duree = "La durée doit être strictement positive";
    }

    if (note === "" || Number(note) < 0 || Number(note) > 10) {
      nouvellesErreurs.note = "La note doit être comprise entre 0 et 10";
    }

    if (!estUrlValide(affiche)) {
      nouvellesErreurs.affiche = "L'affiche doit être une URL d'image valide";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nouveauFilm = {
      titre,
      realisateur,
      genre,
      annee: Number(annee),
      duree: Number(duree),
      note: Number(note),
      affiche,
    };

    if (!validerFormulaire()) {
      return;
    }

    if (filmAModifier) {
      onModifierFilm({
        ...filmAModifier,
        ...nouveauFilm,
      });
    } else {
      onAjouterFilm(nouveauFilm);
    }
  }

  return (
    <form className="film-form" onSubmit={handleSubmit}>
      <h2>{filmAModifier ? "Modifier le film" : "Ajouter un film"}</h2>

      <div className="form-group">
        <label htmlFor="titre">Titre :</label>
        <input
          type="text"
          id="titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        {erreurs.titre && <p className="error-msg">{erreurs.titre}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="realisateur">Réalisateur :</label>
        <input
          type="text"
          id="realisateur"
          value={realisateur}
          onChange={(e) => setRealisateur(e.target.value)}
        />
        {erreurs.realisateur && (
          <p className="error-msg">{erreurs.realisateur}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="genre">Genre :</label>
        <select
          id="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">Choisir un genre</option>
          {genres.map((nomGenre) => (
            <option key={nomGenre} value={nomGenre}>
              {nomGenre}
            </option>
          ))}
        </select>
        {erreurs.genre && <p className="error-msg">{erreurs.genre}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="annee">Année :</label>
        <input
          type="number"
          id="annee"
          value={annee}
          onChange={(e) => setAnnee(e.target.value)}
        />
        {erreurs.annee && <p className="error-msg">{erreurs.annee}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="duree">Durée (minutes) :</label>
        <input
          type="number"
          id="duree"
          value={duree}
          onChange={(e) => setDuree(e.target.value)}
        />
        {erreurs.duree && <p className="error-msg">{erreurs.duree}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="note">Note :</label>
        <input
          type="number"
          id="note"
          step="0.1"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        {erreurs.note && <p className="error-msg">{erreurs.note}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="affiche">Affiche (URL) :</label>
        <input
          type="text"
          id="affiche"
          value={affiche}
          onChange={(e) => setAffiche(e.target.value)}
        />
        {erreurs.affiche && <p className="error-msg">{erreurs.affiche}</p>}
      </div>

      <button type="submit" className="btn-submit">
        {filmAModifier ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
}

export default FilmForm;
