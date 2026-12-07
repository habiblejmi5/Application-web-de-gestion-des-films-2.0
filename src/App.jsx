import "./App.css";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <Navbar />
      <main>
        <h2>Application web de gestion des films</h2>
        <p>Consultez, ajoutez, modifiez et supprimez vos films.</p>
      </main>
      <Footer />
    </div>
  );
}

export default App;
