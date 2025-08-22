// src/components/OTPVerification.js
import React, { useState, useRef, useEffect } from 'react';
import '../styles/OTPVerification.css';

const OTPVerification = ({ phone, onVerified }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [activeInput, setActiveInput] = useState(0);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs.current[activeInput]) {
      inputRefs.current[activeInput].focus();
    }
  }, [activeInput]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    
    if (/^[0-9]$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      if (index < 5) {
        setActiveInput(index + 1);
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const newOtp = [...otp];
      
      if (otp[index]) {
        newOtp[index] = '';
      } else if (index > 0) {
        newOtp[index - 1] = '';
        setActiveInput(index - 1);
      }
      
      setOtp(newOtp);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').slice(0, 6);
    
    if (/^[0-9]{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      setActiveInput(Math.min(5, pastedData.length));
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    // In a real app, you would verify the OTP with your backend
    if (enteredOtp.length === 6) {
      onVerified();
    } else {
      alert('Please enter a valid 6-digit OTP');
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2>OTP Verification</h2>
        <p>Enter the OTP sent to {phone}</p>
        
        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              onFocus={() => setActiveInput(index)}
              className="otp-input"
            />
          ))}
        </div>
        
        <button onClick={handleVerify} className="btn-verify">Verify OTP</button>
        
        <p className="resend-otp">Didn't receive the OTP? <span>Resend OTP</span></p>
      </div>
    </div>
  );
};

export default OTPVerification;