import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import photo4 from './Assets/4.jpg';
import {
  FaSignInAlt,
  FaUserPlus,
  FaEnvelope,
  FaLock,
  FaUser,
  FaGoogle,
} from "react-icons/fa";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compteOpen, setCompteOpen] = useState(false);
  const [loginForm, setLoginForm] = useState(false);
  const [signupForm, setSignupForm] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const formRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (formRef.current && !formRef.current.contains(e.target) && !e.target.closest("#btn-compte")) {
        setCompteOpen(false);
        setLoginForm(false);
        setSignupForm(false);
      }
      if (navRef.current && !navRef.current.contains(e.target) && !e.target.closest(".hamburger")) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("login") === "success") {
      const fullname = params.get("fullname");
      alert(`Bonjour monsieur ${fullname}, votre inscription a bien été réussie !`);
      setCompteOpen(true);
      setLoginForm(true);
      window.history.pushState({}, document.title, window.location.pathname);
    }
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="logo-container">
          <img
            src={photo4}
            alt="Logo"
          />
          <span>Omedev</span>
        </div>

        <nav className={`nav-links ${menuOpen ? "show" : ""}`} ref={navRef}>
          <a href="#">Acceil</a>
          <a href="#">Nos Services</a>
          <a href="#">Sectuers D'activités </a>
          <a href="#">Nos projets</a>
          <a href="#">Nos Experts</a>
          <a href="#"> <a/>
            <button
              className="btn-compte"
              id="btn-compte"
              onClick={(e) => {
                e.stopPropagation();
                setCompteOpen(!compteOpen);
                setLoginForm(false);
                setSignupForm(false);
              }}
            >
              Compte
            </button>

            {compteOpen && (
              <div className="form-compte" ref={formRef}>
                {!loginForm && !signupForm && (
                  <div className="options">
                    <button className="btn-login" onClick={() => setLoginForm(true)}>
                      <FaSignInAlt /> Se connecter
                    </button>
                    <button className="btn-signup" onClick={() => setSignupForm(true)}>
                      <FaUserPlus /> Créer un compte
                    </button>
                    <button className="google-btn">
                      <FaGoogle /> Connexion Google
                    </button>
                  </div>
                )}

                {loginForm && (
                  <div className="form-container active">
                    <h4><FaSignInAlt /> Connexion</h4>
                    <form action="login.php" method="post">
                      <div className="relative">
                        <FaEnvelope className="input-icon" />
                        <input type="email" name="email" placeholder="Adresse e-mail" required />
                      </div>
                      <div className="relative">
                        <FaLock className="input-icon" />
                        <input type="password" name="password" placeholder="Mot de passe" required />
                      </div>
                      <button type="submit" className="submit-btn">Se connecter</button>
                    </form>
                    <p className="form-toggle-text">
                      Pas encore de compte ?{" "}
                      <span className="form-toggle" onClick={() => { setLoginForm(false); setSignupForm(true); }}>
                        Créer un compte
                      </span>
                    </p>
                  </div>
                )}

                {signupForm && (
                  <div className="form-container active">
                    <h4><FaUserPlus /> Inscription</h4>
                    <form action="register.php" method="post">
                      <div className="relative">
                        <FaUser className="input-icon" />
                        <input type="text" name="fullname" placeholder="Nom complet" required />
                      </div>
                      <div className="relative">
                        <FaEnvelope className="input-icon" />
                        <input type="email" name="email" placeholder="Adresse e-mail" required />
                      </div>
                      <div className="relative">
                        <FaLock className="input-icon" />
                        <input type="password" name="password" placeholder="Mot de passe" required />
                      </div>
                      <button type="submit" className="submit-btn">S’inscrire</button>
                    </form>
                    <p className="form-toggle-text">
                      Déjà un compte ?{" "}
                      <span className="form-toggle" onClick={() => { setSignupForm(false); setLoginForm(true); }}>
                        Se connecter
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}
          </a>
        </nav>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </header>
    </>
  );
}