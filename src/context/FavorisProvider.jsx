import { useEffect, useState } from "react";
import { FavorisContext } from "./FavorisContext";

export const FavorisProvider = ({ children }) => {
  const [favoris, setFavoris] = useState(
    JSON.parse(localStorage.getItem("favoris")) || [],
  );

  useEffect(() => {
    localStorage.setItem("favoris", JSON.stringify(favoris));
  }, [favoris]);

  function basculerFavori(id) {
    if (favoris.includes(id)) {
      setFavoris((anciens) => anciens.filter((favori) => favori !== id));
    } else {
      setFavoris((anciens) => [...anciens, id]);
    }
  }

  return (
    <FavorisContext.Provider
      value={{
        favoris,
        basculerFavori,
      }}
    >
      {children}
    </FavorisContext.Provider>
  );
};
