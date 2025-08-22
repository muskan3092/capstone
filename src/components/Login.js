// src/components/Login.js
import React, { useState } from 'react';
import OTPVerification from './OTPVerification';
import '../styles/Login.css';

const Login = ({ switchToSignUp, switchToAdmin }) => {
  const [loginData, setLoginData] = useState({
    phone: '',
    isAdmin: false
  });
  const [errors, setErrors] = useState({});
  const [showOTP, setShowOTP] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!loginData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(loginData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowOTP(true);
    }
  };

  const handleOTPVerified = () => {
    alert(loginData.isAdmin ? 'Admin login successful!' : 'Login successful!');
  };

  if (showOTP) {
    return <OTPVerification phone={loginData.phone} onVerified={handleOTPVerified} />;
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login to Your Account</h2>
        
        <div className="phone-input-section">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={loginData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error' : ''}
            placeholder="Enter your phone number"
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>
        
        <hr className="divider" />
        
        <div className="action-buttons">
          <button onClick={handleSubmit} className="btn-otp">Request for OTP</button>
          <p className="signup-link" onClick={switchToSignUp}>Sign Up</p>
        </div>
        
        <div className="alternative-options">
          <p className="forgot-password">Forget Password?</p>
          <button className="btn-password">Sign in Using Password</button>
        </div>
        
        <div className="admin-option">
          <button onClick={switchToAdmin} className="btn-admin">Sign in as Admin</button>
        </div>
      </div>
    </div>
  );
};

export default Login;