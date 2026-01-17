import React from "react";
import web from "./Assets/web.webp";
import volta from "./Assets/volta.jpg";
import m2 from "./Assets/m2.jpg";
import li from "./Assets/li.jpg";
import paysager from "./Assets/paysager.webp";
import develop from "./Assets/develop.webp";
import rx from "./Assets/rx.jpg";
import info from "./Assets/ingo2.jpg";

const secteur = [
  {
    img: info,
    title: "Consultation Informatiques",
    text: "Accompagnement sur mesure pour booster la performance. Nous offrons des solutions informatiques sur mesure, adaptées aux besoins spécifiques de nos clients.",
  },
  {
    img: web,
    title: "Programmation Innovante",
    text: "Notre équipe développe des applications performantes qui transforment vos idées en réalités.",
  },
  {
    img: "https://images.unsplash.com/photo-1508830524289-0adcbe822b40",
    title: "Design",
    text: "Création d'interfaces intuitives et expérience utilisateur optimisée.",
  },
  {
    img: volta,
    title: "Photo Voltaïques",
    text: "Nous installons des panneaux solaires de grande qualité pour proposer des technologies qui améliorent le bien-être des utilisateurs.",
  },
  {
    img: m2,
    title: "Santé",
    text: "Nous collaborons avec des experts pour proposer des technologies qui améliorent les conditions de vie de la population.",
  },
  {
    img: li,
    title: "Environnement et Biodiversité",
    text: "Nos experts en environnement assurent la prévention de la biodiversité et la protection des écosystèmes.",
  },
  {
    img: paysager,
    title: "Architecture Écologique",
    text: "Nos architectes écologiques conçoivent des bâtiments modernes tout en réduisant la pollution.",
  },
  {
    img: develop,
    title: "Développement Web et Mobile",
    text: "Nous aidons les entreprises à améliorer leur présence en ligne avec des solutions web et mobiles personnalisées.",
  },
  {
    img: rx,
    title: "Réseau et Administration",
    text: "Nos experts réseau assurent la mise en œuvre et la sécurité de vos infrastructures informatiques.",
  },
];

function Secteur() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2>Nos Secteurs d'interventions</h2>
          <p>
            Une large gamme de services pour accompagner vos projets, adaptés à
            vos besoins.
          </p>
        </div>

        <div className="services-grid">
          {secteur.map((service, index) => (
            <div
              className="service-card"
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <img src={service.img} alt={service.title} />
              <h5>{service.title}</h5>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="innovation-banner">
        <h2>Omedev services intervient dans toutes les secteurs de la vie </h2>
        <p>Donner de style dans nos projtes </p>
      </div>
    </section>
  );
}

export default Secteur;
