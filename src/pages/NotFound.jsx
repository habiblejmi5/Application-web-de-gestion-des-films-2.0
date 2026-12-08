import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p className="message">Page introuvable.</p>
      <Link className="btn-retour" to="/">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;