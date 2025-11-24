
import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import styles from './LoginForm.module.css';

function LoginForm() {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });


  const { login, loading } = useAuth();
  const navigate = useNavigate();


  function validateInput(emailValue, passwordValue) {
    const newErrors = { email: '', password: '' };
    let isValid = true;

    const email = (emailValue || '').trim();
    const password = (passwordValue || '').trim();

    if (email === '') {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
      isValid = false;
    }

    if (password === '') {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
  
    const emailValue = emailRef.current ? emailRef.current.value : '';
    const passwordValue = passwordRef.current ? passwordRef.current.value : '';

    const valid = validateInput(emailValue, passwordValue);
    
    if (valid) {
      setSubmitted(true);
      
      // 🔗 NEW: Use AuthContext login instead of onSuccess prop
      const result = await login(emailValue, passwordValue);
      
      if (result.success) {
        
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      }
    } else {
      setSubmitted(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formGroup}>
        <label htmlFor="email" className={styles.inputLabel}>Email</label>
        <input
          id="email"
          type="email"
          ref={emailRef}
          placeholder="you@example.com"
          className={styles.inputField}
          aria-describedby="email-error"
          disabled={loading}
        />
        <div
          id="email-error"
          role="alert"
          className={`${styles.errorMsg} ${errors.email ? styles.visible : ''}`}
        >
          {errors.email}
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="password" className={styles.inputLabel}>Password</label>
        <input
          id="password"
          type="password"
          ref={passwordRef}
          placeholder="Enter your password"
          className={styles.inputField}
          aria-describedby="password-error"
          disabled={loading} 
        />
        <div
          id="password-error"
          role="alert"
          className={`${styles.errorMsg} ${errors.password ? styles.visible : ''}`}
        >
          {errors.password}
        </div>
      </div>

      <div className={styles.actions}>
        <button 
          type="submit" 
          className={styles.signInButton} 
          aria-pressed={submitted}
          disabled={loading} 
        >
          {loading ? 'Signing In...' : 'Sign In'} 
        </button>
      </div>

      {submitted && (
        <p className={styles.successMessage} role="status">
          {loading ? 'Authenticating...' : 'Login successful! Redirecting...'}
        </p>
      )}
    </form>
  );
}

export default LoginForm;