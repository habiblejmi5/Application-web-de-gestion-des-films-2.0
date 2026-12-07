import { useContext } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { FavorisContext } from "../context/FavorisContext";

export const Navbar = () => {
  const { favoris } = useContext(FavorisContext);

  return (
    <nav>
      <Link to="/">Accueil</Link>
      <Link to="/films">Films</Link>
      <Link to="/films/ajouter">Ajouter un film</Link>
      <Link to="/favoris">Mes favoris ({favoris.length})</Link>
    </nav>
  );
};
