import React, { useState } from "react";
import styles from '../../pages/Login/login.module.css';

function RegisterForm({ onSuccess, onSwitchToLogin }) {
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.businessName.trim()) return "Business name is required";
    if (!form.email.includes("@")) return "Invalid email";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword)
      return "Passwords do not match";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    // MOCK REGISTER (backend will replace this)
    const payload = {
      businessName: form.businessName,
      email: form.email,
    };

    console.log("Register success:", payload);

    if (onSuccess) onSuccess(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Business Account</h2>

      {error && <p className={styles.error}>{error}</p>}

      <input
        type="text"
        name="businessName"
        placeholder="Business Name"
        value={form.businessName}
        onChange={handleChange}
        className={styles.input}
      />

      <input
        type="email"
        name="email"
        placeholder="Business Email"
        value={form.email}
        onChange={handleChange}
        className={styles.input}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className={styles.input}
      />

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={handleChange}
        className={styles.input}
      />

      <button type="submit" className={styles.primaryButton}>
        Create Account
      </button>

      <p className={styles.switchText}>
        Already have an account?{" "}
        <span onClick={onSwitchToLogin} className={styles.link}>
          Login
        </span>
      </p>
    </form>
  );
}

export default RegisterForm;