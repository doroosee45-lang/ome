import React from 'react';
import Navbar from './Navbar';
import Slider from './Slider';
import Services from "./Services";
import Secteur from "./Secteur";
import Features from "./Features";
import NosCentres from "./NosCentres";
import Realisations from "./Realisations"
import Footer from "./Footer.jsx"
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Slider />
      <Services/>
      <Secteur/>
      <Features/>
      <NosCentres/>
      <Realisations/>
      <Footer />
  
    </>
  
  );
}

export default App;
