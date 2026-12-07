import { useState } from "react";
import { FilmContext } from "./FilmContext";
import { initialFilms } from "../data/films";

export const FilmProvider = ({ children }) => {
  const [films, setFilms] = useState(initialFilms);

  function ajouterFilm(nouveauFilm) {
    const filmAvecId = {
      ...nouveauFilm,
      id: Date.now(),
    };
    setFilms((anciensFilms) => [...anciensFilms, filmAvecId]);
  }

  function modifierFilm(id, filmModifie) {
    setFilms((anciensFilms) =>
      anciensFilms.map((film) =>
        film.id === id ? { ...filmModifie, id: film.id } : film,
      ),
    );
  }

  return (
    <FilmContext.Provider
      value={{
        films,
        ajouterFilm,
        modifierFilm,
      }}
    >
      {children}
    </FilmContext.Provider>
  );
};
