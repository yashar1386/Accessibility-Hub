import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";
import RegisterForm from "../../components/auth/RegisterForm";
import LoginFeatures from "./LoginFeatures";
import styles from "./login.module.css";

function LoginPage() {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSuccess = () => {
    navigate("/dashboard");
  };

  return (
    <main className={styles.loginContainer}>
      <section className={styles.loginCard}>
        <header className={styles.brand}>
          <h1>Accessibility Hub</h1>
          <p className={styles.subtitle}>Business Portal</p>
        </header>

        {!isRegistering ? (
          <LoginForm onSuccess={handleSuccess} />
        ) : (
          <RegisterForm
            onSuccess={handleSuccess}
            onSwitchToLogin={() => setIsRegistering(false)}
          />
        )}

        {!isRegistering && (
          <div className={styles.secondaryActions}>
            <button
              className={styles.createAccountButton}
              onClick={() => setIsRegistering(true)}
            >
              Create Business Account
            </button>
          </div>
        )}
      </section>

      <aside className={styles.rightColumn}>
        <LoginFeatures />
      </aside>
    </main>
  );
}

export default LoginPage;