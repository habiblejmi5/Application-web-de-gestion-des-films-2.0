import { useEffect, useState } from "react";
import { FilmContext } from "./FilmContext";
import {
  getFilms,
  addFilm,
  updateFilm,
  deleteFilm,
} from "../services/filmService";

export const FilmProvider = ({ children }) => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function chargerFilms() {
      try {
        const data = await getFilms();
        setFilms(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    chargerFilms();
  }, []);

  async function ajouterFilm(nouveauFilm) {
    try {
      setError(null);
      const data = await addFilm(nouveauFilm);
      setFilms((anciens) => [...anciens, data]);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function modifierFilm(id, filmModifie) {
    try {
      setError(null);
      const data = await updateFilm(id, filmModifie);
      setFilms((anciens) => anciens.map((f) => (f.id === id ? data : f)));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function supprimerFilm(id) {
    try {
      setError(null);
      await deleteFilm(id);
      setFilms((anciens) => anciens.filter((f) => f.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  return (
    <FilmContext.Provider
      value={{
        films,
        loading,
        error,
        ajouterFilm,
        modifierFilm,
        supprimerFilm,
      }}
    >
      {children}
    </FilmContext.Provider>
  );
};
