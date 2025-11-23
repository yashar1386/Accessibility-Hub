import React from 'react';
import LoginForm from './LoginForm';
import LoginFeatures from './LoginFeatures';
import styles from './login.module.css';

function LoginPage() {
// onSuccess could be wired to context or navigation
const handleSuccess = (payload) => {
// placeholder: in real app store token & redirect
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