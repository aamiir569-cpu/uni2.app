import { useState } from "react";
import "./StudentForm.css";

const INITIAL_FORM = {
  nom: "",
  prenom: "",
  age: "",
  email: "",
  phone: "",
  adresse: "",
  filiere: "",
  anneeEtude: "",
};

function StudentForm({ onAjouterEtudiant }) {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nouvelEtudiant = {
      nom: form.nom,
      prenom: form.prenom,
      age: Number(form.age),
      email: form.email,
      phone: form.phone,
      adresse: form.adresse,
      filiere: form.filiere,
      anneeEtude: form.anneeEtude,
    };

    onAjouterEtudiant(nouvelEtudiant);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="student-form-wrapper">
      <form className="student-form" onSubmit={handleSubmit}>
        <h2>Ajouter un étudiant</h2>

        <div className="field">
          <label htmlFor="nom">Nom</label>
          <input type="text" id="nom" name="nom" value={form.nom} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="prenom">Prénom</label>
          <input type="text" id="prenom" name="prenom" value={form.prenom} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="age">Âge</label>
          <input type="number" id="age" name="age" min="15" value={form.age} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" value={form.email} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="phone">Téléphone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            pattern="(\+216 ?)?[0-9]{8}"
            title="8 chiffres, avec ou sans +216"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="adresse">Adresse</label>
          <input type="text" id="adresse" name="adresse" value={form.adresse} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="filiere">Filière</label>
          <select id="filiere" name="filiere" value={form.filiere} onChange={handleChange} required>
            <option value="">Sélectionner une filière</option>
            <option value="GLSI">GLSI</option>
            <option value="IOT">IoT</option>
            <option value="IRS">IRS</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="anneeEtude">Année universitaire</label>
          <input
            type="text"
            id="anneeEtude"
            name="anneeEtude"
            placeholder="2026/2027"
            pattern="[0-9]{4}/[0-9]{4}"
            title="Format : 2026/2027"
            value={form.anneeEtude}
            onChange={handleChange}
            required
          />
        </div>

        <div className="actions full">
          <button type="submit">Envoyer</button>
          
        
        </div>
      </form>
    </div>
  );
}

export default StudentForm;