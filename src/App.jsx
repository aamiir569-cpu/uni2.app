import "./App.css";
import { Route, Routes } from "react-router-dom";
import Header from "./assets/components/header";
import Navbar from "./assets/components/navbar";
import Footer from "./assets/components/footer";
import Home from "./pages/Home";
import Etudiants from "./pages/Etudiants";
import DetailEtudiant from "./pages/DetailEtudiant";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="App">
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/etudiants" element={<Etudiants />} />
        <Route path="/etudiants/:id" element={<DetailEtudiant />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;