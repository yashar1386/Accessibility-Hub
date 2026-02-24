import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import styles from "./LoginForm.module.css";

function LoginForm({ onSuccess }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.includes("@")) {
      setError("Invalid email");
      return;
    }

    login(form.email);
    if (onSuccess) onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      {error && <p className={styles.error}>{error}</p>}

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        className={styles.input}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
        className={styles.input}
      />

      <button type="submit" className={styles.primaryButton}>
        Login
      </button>
    </form>
  );
}

export default LoginForm;