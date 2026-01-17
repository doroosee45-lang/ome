import React from "react";

const Realisations = () => {
  const projets = [
    {
      img: "qualité.jpg",
      titre: "Construction écologique",
      texte: "Des standards élevés pour chaque projet.",
    },
    {
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      titre: "Application mobile",
      texte: "Application mobile native avec onboarding et analytics intégrés.",
    },
    {
      img: "rdc.jpg",
      titre: "Milikongo DRC",
      texte: "Application développée pour la gestion de militaires.",
    },
    {
      img: "log.jpg",
      titre: "Plateforme e-commerce",
      texte: "Refonte complète d’une boutique en ligne avec optimisation de la conversion et performances.",
    },
  ];

  const partenaires = [
    { img: "acan.jpg", alt: "Partenaire 1" },
    { img: "bana.jpg", alt: "Partenaire 2" },
    { img: "https://via.placeholder.com/150x80?text=Logo+3", alt: "Partenaire 3" },
    { img: "https://via.placeholder.com/150x80?text=Logo+4", alt: "Partenaire 4" },
  ];

  return (
    <div>
      {/* === RÉALISATIONS === */}
      <section id="realisations" className="realisations">
        <div className="container">
          <div className="header-section">
            <h2>Nos Réalisations</h2>
            <p>Découvrez quelques exemples d’accompagnements et projets clients</p>
          </div>

          <div className="realisations-grid">
            {projets.map((projet, index) => (
              <div className="feature-card" key={index}>
                <img src={projet.img} alt={projet.titre} />
                <h6>{projet.titre}</h6>
                <p>{projet.texte}</p>
                <a href="#" className="btn-primary">
                  Voir plus →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PARTENAIRES === */}
      <section id="partenaires" className="partenaires">
        <div className="container">
          <div className="header-section">
            <h2>Nos Partenaires</h2>
            <p>Nous travaillons avec des partenaires de confiance.</p>
          </div>

          <div className="partenaires-grid">
            {partenaires.map((p, index) => (
              <div className="partner-card" key={index}>
                <img src={p.img} alt={p.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Realisations;
