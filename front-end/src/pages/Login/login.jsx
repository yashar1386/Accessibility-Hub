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
                
<form>
<label>
Email:
</label><input/><br></br>

<label>
    Password:
</label><input/><br></br>


<label>Remember Me</label>
<input type="checkbox"/>

<button>Submit</button>

<button>Create Account</button>


<button>Forgot Account</button>
</form>

                </section>
            </main>


    );
}





export default Login;