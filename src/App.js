// src/App.js
import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import SignUp from './components/SignUp';
import Login from './components/Login';

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSplashFinish = () => {
    setCurrentScreen('login');
  };

  const switchToSignUp = () => {
    setCurrentScreen('signup');
  };

  const switchToLogin = () => {
    setCurrentScreen('login');
    setIsAdmin(false);
  };

  const switchToAdmin = () => {
    setCurrentScreen('login');
    setIsAdmin(true);
  };

  return (
    <div className="App">
      {currentScreen === 'splash' && (
        <SplashScreen onFinish={handleSplashFinish} />
      )}
      {currentScreen === 'signup' && (
        <SignUp switchToLogin={switchToLogin} />
      )}
      {currentScreen === 'login' && (
        <Login
          switchToSignUp={switchToSignUp}
          switchToAdmin={switchToAdmin}
          isAdmin={isAdmin}
        />
      )}
    </div>
  );
}

export default App;