import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page-content home-page">
      <h2>Bienvenue dans la gestion des étudiants</h2>
      <p>
        Consultez les étudiants de l'ISI Mahdia et gérez leurs informations.
      </p>
      <Link className="btn" to="/etudiants">Voir les étudiants</Link>
    </main>
  );
}

export default Home;
