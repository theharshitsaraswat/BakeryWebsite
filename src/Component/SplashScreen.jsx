import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onFinish, 800); // Animation khatam hone ke baad hide karega
    }, 3000); // 3 second tak dikhega

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
      <h1 className="splash-title">THE KIRTI BAKERS</h1>
      <p className="splash-subtitle">Freshly Baked With Love</p>
    </div>
  );
};

export default SplashScreen;