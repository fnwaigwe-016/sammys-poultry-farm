import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


// SIGN UP
export function signup(email, password) {

    createUserWithEmailAndPassword(auth, email, password)

    .then((userCredential) => {

        alert("Account created successfully!");

        console.log(userCredential.user);

    })

    .catch((error) => {

        alert(error.message);

    });

}


// LOGIN
export function login(email, password) {

    signInWithEmailAndPassword(auth, email, password)

    .then((userCredential) => {

        alert("Login successful!");

        console.log(userCredential.user);

    })

    .catch((error) => {

        alert(error.message);

    });

}