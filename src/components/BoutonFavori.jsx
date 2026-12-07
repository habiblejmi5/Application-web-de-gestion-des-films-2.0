import { useContext } from "react";
import "./BoutonFavori.css";
import { FavorisContext } from "../context/FavorisContext";

function BoutonFavori({ id }) {
  const { favoris, basculerFavori } = useContext(FavorisContext);
  const estFavori = favoris.includes(id);

  return (
    <button className="btn-favori" onClick={() => basculerFavori(id)}>
      {estFavori ? "❤️" : "🤍"}
    </button>
  );
}

export default BoutonFavori;
