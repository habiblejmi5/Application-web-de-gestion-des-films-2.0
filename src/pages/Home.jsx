import { Link } from "react-router-dom";
import "./Home.css";
import logo from "../assets/logo.svg";

function Home() {
  return (
    <section className="home">
      <img src={logo} alt="Logo MBC 2 Pro Max" />
      <h1>Bienvenue sur MBC 2 Pro Max</h1>
      <h2>Application de gestion des films</h2>
      <p>
        Consultez le catalogue, recherchez un film par son titre et filtrez les
        films par genre.
      </p>
      <Link className="btn-decouvrir" to="/films">
        Découvrir les films
      </Link>
    </section>
  );
}

export default Home;
