import { Link, useParams } from "react-router-dom";
import { useStudentContext } from "../context/StudentContext";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useStudentContext();
  const etudiant = etudiants.find((item) => String(item.id) === id);

  if (!etudiant) {
    return (
      <main className="page-content">
        <h2>Étudiant introuvable</h2>
        <Link className="btn" to="/etudiants">Retour aux étudiants</Link>
      </main>
    );
  }

  return (
    <main className="page-content student-detail">
      <img
        src={etudiant.image}
        alt={`${etudiant.prenom} ${etudiant.nom}`}
        className="profile-image"
      />
      <h2>Détails de l'étudiant</h2>
      <p><strong>Nom :</strong> {etudiant.nom}</p>
      <p><strong>Prénom :</strong> {etudiant.prenom}</p>
      <p><strong>Âge :</strong> {etudiant.age} ans</p>
      <p><strong>Email :</strong> {etudiant.email}</p>
      <p><strong>Téléphone :</strong> {etudiant.phone || "Non renseigné"}</p>
      <p><strong>Adresse :</strong> {etudiant.adresse || "Non renseignée"}</p>
      <p><strong>Filière :</strong> {etudiant.filiere}</p>
      <p><strong>Année d'étude :</strong> {etudiant.anneeEtude}</p>
      <Link className="btn" to="/etudiants">Retour à la liste</Link>
    </main>
  );
}

export default DetailEtudiant;
