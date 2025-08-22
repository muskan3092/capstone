// src/components/SplashScreen.js
import React, { useEffect } from 'react';
import '../styles/SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // Show splash screen for 3 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-container">
      <div className="splash-content">
        <h1 className="splash-title">SmartVAS</h1>
        <p className="splash-message">Your Gateway to Value-Added Services</p>
      </div>
    </div>
  );
};

export default SplashScreen;