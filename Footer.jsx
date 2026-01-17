import React, { useState } from "react";
import { FaFacebookF, FaYoutube, FaTwitter, FaWhatsapp, FaDiscord, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (email.trim() === "") {
      alert("Veuillez entrer une adresse e-mail.");
    } else {
      alert(`Merci ! Vous êtes abonné avec ${email}`);
      setEmail("");
    }
  };

  return (
    <>
      {/* === BOUTON DEMANDE DE DEVIS === */}
      <div className="text-center mt-5 devis-section" data-aos="fade-up">
        <a href="/contact" className="btn-accent btn-lg">
          Demandez un devis
        </a>
      </div>

      {/* === FOOTER === */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            {/* À PROPOS */}
            <div className="col">
              <h3>À PROPOS</h3>
              <p>
                Nous sommes une entreprise spécialisée en digitalisation et numérisation basée sur le développement web. 
                Nous portons des innovations sur vos idées et vous offrons des services de qualité pour les innovations numériques.
              </p>
              <div className="newsletter">
                <h4>Newsletter</h4>
                <input
                  type="email"
                  placeholder="Votre e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={handleSubscribe}>S'abonner</button>
              </div>
            </div>

            {/* NAVIGATION */}
            <div className="col">
              <h3>NAVIGATION</h3>
              <ul>
                <li><a href="#">Accueil</a></li>
                <li><a href="#">Explorez Nous</a></li>
                <li><a href="#">Galerie Média</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="/formP">Partenariats</a></li>
                <li><a href="/contact">Contacts</a></li>
              </ul>
            </div>

            {/* DÉVELOPPEUR */}
            <div className="col">
              <h3>Développeur MEYA Doro<br />Omedev Services</h3>
              <img src="om.jpg" alt="Développeur" className="dev-photo" />
              <p>Développeur Web & Mobile basé en Tunisie. Passionné par les solutions numériques pour l'Afrique.</p>

              <div className="social-icons">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaYoutube /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaWhatsapp /></a>
                <a href="#"><FaDiscord /></a>
                <a href="#"><FaInstagram /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
