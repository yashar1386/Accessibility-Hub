import React from 'react';
import styles from './LoginFeatures.module.css';

function LoginFeatures() {
return (

// Place links to all the other features when they are ready 
<aside className={styles.features} aria-hidden>
<div className={styles.featureCard}>
<h3>Track Progress</h3>
<p>View your business accessibility score and monitor improvements over time.</p>
</div>

<div className={styles.featureCard}>
<h3>Learn Best Practices</h3>
<p>Short guides and checklists to improve inclusivity in your spaces.</p>
</div>

<div className={styles.featureCard}>
<h3>Meet Compliance</h3>
<p>Step-by-step tasks to help you reach local accessibility standards.</p>
</div>
</aside>
);
}

export default LoginFeatures;