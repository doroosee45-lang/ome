import React, { useEffect, useState } from 'react';
import photo1 from './Assets/1.jpg';
import photo2 from './Assets/2.jpg';
import photo3 from './Assets/3.webp';
import photo4 from './Assets/4.jpg';


const slides = [
  {
    image: photo4,
    title: " Nous vous invitons de venir découvrire la company omedev services",
    text: "Grace à nos solution bassé à la digitalisation et innovation numériques, nous vous proposont des meilleur services des qualités",
  },
  {
    image: photo2,
    title: " Nous aidons les entreprises à ",
    text: "",
  },
  {
    image: photo3,
    title: " Croitre,  Construire l'avenir meilleur",
    text: "",
  },
  
  {
    image: photo1,
    title: "Innover, atteindres ces objectifs ",
    text: "",
  },
];

function Slider() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [progress, setProgress] = useState(0);

  // Transition automatique + effet de fondu
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setProgress(0);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % slides.length);
        setFade(true);
      }, 700);
    }, 6000);

    const progressInterval = setInterval(() => {
      setProgress((p) => (p < 100 ? p + 1 : 100));
    }, 60); // 6 secondes = 100%

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, []);

  const handlePrev = () => {
    setFade(false);
    setProgress(0);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + slides.length) % slides.length);
      setFade(true);
    }, 700);
  };

  const handleNext = () => {
    setFade(false);
    setProgress(0);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
      setFade(true);
    }, 700);
  };

  return (
    <div className="slider-container">
      <div className="slider">
        <div className={`slide ${fade ? "fade-in" : "fade-out"}`}>
          <img src={slides[index].image} alt="slide" />
          <div className="text-overlay">
            <h2>{slides[index].title}</h2>
            <p>{slides[index].text}</p>
            <div className="btn-group">
              <button className="cta-btn">Découvrir</button>
              <button className="cta-btn secondary">Nos services</button>
            </div>
          </div>
        </div>

        {/* Flèches de navigation */}
        <button className="prev-btn" onClick={handlePrev}>
          &#10094;
        </button>
        <button className="next-btn" onClick={handleNext}>
          &#10095;
        </button>

        {/* Barre de progression */}
        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default Slider;
