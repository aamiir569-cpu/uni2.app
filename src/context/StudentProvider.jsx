import { useState } from "react";
import { defaultImg, etudiantsInitiaux } from "../data/student";
import { StudentContext } from "./StudentContext";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  function ajouterEtudiant(nouvelEtudiant) {
    setEtudiants((prev) => [
      ...prev,
      { ...nouvelEtudiant, id: Date.now(), image: defaultImg },
    ]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((prev) => prev.filter((etudiant) => etudiant.id !== id));
  }

  function modifierPrenom(id, nouveauPrenom) {
    setEtudiants((prev) =>
      prev.map((etudiant) =>
        etudiant.id === id ? { ...etudiant, prenom: nouveauPrenom } : etudiant
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{ etudiants, ajouterEtudiant, supprimerEtudiant, modifierPrenom }}
    >
      {children}
    </StudentContext.Provider>
  );
}
