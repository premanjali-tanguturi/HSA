function isEmailValid(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function isPasswordStrong(password) {
    const strongPasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    return strongPasswordPattern.test(password);
}

function isFieldNotEmpty(field) {
    return field.trim() !== '';
}

export { isEmailValid, isPasswordStrong, isFieldNotEmpty };