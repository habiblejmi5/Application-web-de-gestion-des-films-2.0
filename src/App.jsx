import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Films from "./pages/Films";
import DetailFilm from "./pages/DetailFilm";
import NotFound from "./pages/NotFound";
import { FilmProvider } from "./context/FilmProvider";

function App() {
  return (
    <FilmProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/films" element={<Films />} />
            <Route path="/films/:id" element={<DetailFilm />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </FilmProvider>
  );
}

export default App;
