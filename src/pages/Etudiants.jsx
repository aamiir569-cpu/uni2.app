import { useState } from "react";
import StudentCard from "../assets/components/StudentCard";
import StudentForm from "../assets/components/StudentForm";
import { useStudentContext } from "../context/StudentContext";

function Etudiants() {
  const { etudiants, ajouterEtudiant } = useStudentContext();
  const [filtre, setFiltre] = useState("");

  const etudiantsAffiches = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(filtre.toLowerCase())
  );

  return (
    <main className="page-content">
      <StudentForm onAjouterEtudiant={ajouterEtudiant} />
      <h2 className="titre-page">Liste des étudiants</h2>

      <div className="filtre">
        <label htmlFor="filtre-etudiants">Filtrer par filière</label>
        <input
          id="filtre-etudiants"
          type="text"
          value={filtre}
          onChange={(event) => setFiltre(event.target.value)}
          placeholder="Ex. GLSI"
        />
      </div>

      <div className="container">
        {etudiantsAffiches.map((etudiant) => (
          <StudentCard key={etudiant.id} {...etudiant} />
        ))}
        {etudiantsAffiches.length === 0 && (
          <p>Aucun étudiant ne correspond à cette filière.</p>
        )}
      </div>
    </main>
  );
}

export default Etudiants;
