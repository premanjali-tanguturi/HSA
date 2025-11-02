// validation.js

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function validatePassword(password) {
    return password.length >= 6; // Minimum length of 6 characters
}

function validateForm(form) {
    const email = form.email.value;
    const password = form.password.value;
    let isValid = true;

    if (!validateEmail(email)) {
        isValid = false;
        alert("Please enter a valid email address.");
    }

    if (!validatePassword(password)) {
        isValid = false;
        alert("Password must be at least 6 characters long.");
    }

    return isValid;
}

export { validateEmail, validatePassword, validateForm };