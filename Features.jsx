import React from "react";
import qualite from "./Assets/qualité.jpg";
import innovation from "./Assets/innovation.jpg";
import flexibilite from "./Assets/la-flexibilite.png";
import support from "./Assets/heur.jpg";

const features = [
  {
    img: qualite,
    title: "Qualité",
    text: "Des standards élevés pour chaque projet.",
  },
  {
    img: innovation,
    title: "Innovation",
    text: "Toujours à la pointe des dernières technologies.",
  },
  {
    img: flexibilite,
    title: "Fiabilité",
    text: "Nous respectons nos engagements à chaque étape.",
  },
  {
    img: support,
    title: "Support 24/7",
    text: "Une assistance réactive à tout moment.",
  },
];

function Features() {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2>Pourquoi nous choisir ?</h2>
          <p>Des points forts qui font la différence pour votre entreprise.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img src={feature.img} alt={feature.title} />
              <h6>{feature.title}</h6>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
