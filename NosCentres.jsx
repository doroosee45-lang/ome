import React from "react";

// ✅ Import des images depuis src/Assets
import enf from "./Assets/volta.jpg";
import env from "./Assets/4.jpg";
import gad from "./Assets/li.jpg";
import ec2 from "./Assets/m2.jpg";
import ec1 from "./Assets/rx.jpg";
import bd from "./Assets/volta.jpg";

const NosCentres = () => {
  const centres = [
    {
      img: enf,
      title: "Formation en Enseignement",
      text: "Nous offrons des programmes de formation dans divers domaines pour renforcer les compétences de vos équipes.",
    },
    {
      img: env,
      title: "Cemav",
      text: "Nous avons un centre de formation, Centre d’Étude de Maintenance et Adaptation Variétale (CEMAV), pour renforcer les capacités des entrepreneurs locaux.",
    },
    {
      img: gad,
      title: "Garderie",
      text: "Nous offrons des services de garderie pour aider les parents qui travaillent.",
    },
    {
      img: ec2,
      title: "Clinique",
      text: "Nous disposons d’une clinique assurant les premiers soins des enfants pendant les heures scolaires.",
    },
    {
      img: ec1,
      title: "Complexe scolaire",
      text: "Notre complexe scolaire offre un enseignement de qualité avec des formateurs qualifiés.",
    },
    {
      img: bd,
      title: "Pratique et professionnel",
      text: "Centre de pratique spécialisé en Développement Web, Mobile et Réseaux Informatiques.",
    },
  ];

  return (
    <section id="secteurs" className="nos-centres">
      <div className="container">
        <div className="text-center header-section" data-aos="fade-up">
          <h2 className="fw-bold">Nos Centres de Formation</h2>
          <p className="text-muted">
            Nous disposons de plusieurs centres pour le renforcement des capacités.
          </p>
        </div>

        {/* ✅ Grille responsive */}
        <div className="centres-grid">
          {centres.map((centre, index) => (
            <div
              key={index}
              className="sector-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img src={centre.img} alt={centre.title} />
              <div className="mt-3">
                <h5>{centre.title}</h5>
                <p className="text-muted small">{centre.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center py-4">
          <a href="#contact" className="btn btn-accent btn-lg">
            Inscrivez-vous
          </a>
        </div>
      </div>
    </section>
  );
};

export default NosCentres;
