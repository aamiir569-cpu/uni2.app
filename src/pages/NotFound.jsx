import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page-content">
      <h2>Page introuvable</h2>
      <p>L'adresse demandée ne correspond à aucune page.</p>
      <Link className="btn" to="/">Retour à l'accueil</Link>
    </main>
  );
}

export default NotFound;
