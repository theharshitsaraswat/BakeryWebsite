import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Footer from './Component/Footer';
import SplashScreen from './Component/SplashScreen';
import FloatingWhatsApp from './Component/FloatingWhatsApp';
import Home from './Pages/Home';
import Cakes from './Pages/Cakes';
import ProductCard from './Component/ProductCard';
import About from './Pages/About';
import Contact from './Pages/Contact';
import ScrollToTop from "./Component/ScrollToTop"; 

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cakes" element={<Cakes />} />
          <Route path="/product/:id" element={<ProductCard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <FloatingWhatsApp />
        <Footer />
      </Router>
    </>
  );
}

export default App;