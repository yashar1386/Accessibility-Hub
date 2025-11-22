import React from "react";
import { useState } from "react";
import { useRef } from "react";

function Login() {

const emailRef = useRef(null);
const passwordRef = useRef(null);

const [rememberMe, setRememberMe] = useState(false);
const [submitted, setSubmitted] = useState(false);
const [errors, setErrors] = useState({
    email: "",
    password: ""
});


function handleSubmit(e) {
    e.preventDefault();

const emailValue = emailRef.current.value.trim();
const passwordValue = passwordRef.current.value.trim();

  }

    return (
        <main className="loginContainer">
            <section className="loginCard">
                
<form onSubmit={handleSubmit}>
<label>Email:</label>
<input/><br></br>

<label>Password:</label>
<input/><br></br>




<button type="button" >Submit</button>

<button type="button">Create Account</button>

<button type="button">Forgot Account</button>
</form>

                </section>
            </main>


    );
}

export default Login;