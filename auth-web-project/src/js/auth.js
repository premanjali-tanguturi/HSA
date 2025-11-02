// auth.js

// Function to handle user sign-in
function signIn(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Perform sign-in logic (e.g., API call)
    console.log('Signing in with:', email, password);
    // Add your sign-in logic here
}

// Function to handle user sign-up
function signUp(event) {
    event.preventDefault();
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    // Perform sign-up logic (e.g., API call)
    console.log('Signing up with:', username, email, password);
    // Add your sign-up logic here
}

// Event listeners for the forms
document.getElementById('login-form').addEventListener('submit', signIn);
document.getElementById('signup-form').addEventListener('submit', signUp);