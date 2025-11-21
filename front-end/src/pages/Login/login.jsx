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

    return (
        <main className="loginContainer">
            <section className="loginCard">
                
                </section>
            </main>


    );
}





export default Login;