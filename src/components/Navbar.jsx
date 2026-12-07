import { Link } from "react-router-dom";
import "./Navbar.css";

export const Navbar = () => {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      <Link to="/films">Films</Link>
    </nav>
  );
};
