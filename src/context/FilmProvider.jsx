import { useState } from "react";
import { FilmContext } from "./FilmContext";
import { initialFilms } from "../data/films";

export const FilmProvider = ({ children }) => {
  const [films, setFilms] = useState(initialFilms);

  return (
    <FilmContext.Provider value={{ films, setFilms }}>
      {children}
    </FilmContext.Provider>
  );
};
