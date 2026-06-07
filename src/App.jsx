import { useState } from 'react'
import LandingPageSection from './pages/Landingpage';
import Work from './pages/SelectedWork'
import About from './pages/About'
import Stack from './pages/Techstack';
import Creative from './pages/Testimony';
import Footer from './pages/Footer';
import HeaderSec from './pages/Header';

function App() {
  return (
   <>
      <HeaderSec />
      <LandingPageSection />
      <Work />
      <About />
      <Stack/>
      <Creative />
      <Footer />
    </>
  )
}

export default App