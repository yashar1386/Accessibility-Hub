import React from 'react';
import LoginForm from './LoginForm';
import LoginFeatures from './LoginFeatures';
import styles from './login.module.css';
import { useNavigate } from 'react-router-dom';

function LoginPage() {

const navigate = useNavigate();


  const goToDemo = () => {
    navigate('/dashboard');
  };



const handleSuccess = (payload) => {

console.log('Login success', payload);
};

return (
<main className={styles.loginContainer}>
<section className={styles.loginCard}>
<header className={styles.brand}>
<h1>Accessibility Hub</h1>
<p className={styles.subtitle}>Business Portal</p>
</header>

<LoginForm onSuccess={handleSuccess} />


  
        <button 
          onClick={goToDemo}
          style={{
            background: '#28a745',
            color: 'white',
            border: 'none',
            padding: '12px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            width: '100%',
            margin: '10px 0'
          }}
        >
          🚀 View Demo Dashboard
        </button>

<div className={styles.secondaryActions}>
 
<button className={styles.createAccountButton} type="button">Create Business Account</button>
</div>
</section>

<aside className={styles.rightColumn}>
<LoginFeatures />
</aside>
</main>
);
}

export default LoginPage;