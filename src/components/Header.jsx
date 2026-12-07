import "./Header.css";
import logo from "../assets/logo.svg";

export const Header = () => {
  return (
    <header>
      <img src={logo} alt="Logo MBC 2 Pro Max" />
      <div>
        <h1>MBC 2 Pro Max</h1>
        <p>Gestion des films</p>
      </div>
    </header>
  );
};
