//Selecting DOM elements
const form = document.querySelector("#registrationForm")
const username = document.getElementById("username")
const email = document.getElementById("email")
const password = document.getElementById("password")
const confirmPassword = document.getElementById("confirmPassword")
const usError = document.getElementById("usernameError")
const emailError = document.getElementById("emailError")
const pwError = document.getElementById("passwordError")
const cpwError = document.getElementById("confirmPasswordError")


//Load saved username in localStorage
function loadSavedUsername() {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
        username.value = storedUsername;
    }
}
loadSavedUsername();

//Event listeners
username.addEventListener('input', function () {
    validateUsername();
});
email.addEventListener('input', function () {
    validateEmail();
});
password.addEventListener('input', function () {
    validatePassword();
    if (confirmPassword.value !==''){
        validateConfirmPassword();
    }
});
confirmPassword.addEventListener('input', function () {
    validateConfirmPassword();
});

//Field validation functions to call later
function validateUsername() {
    if (username.validity.valueMissing) {
        username.setCustomValidity('Please enter a valid username.');
    } else if (username.validity.tooShort) {
        username.setCustomValidity('Username is too short.');
    }
    else {
        username.setCustomValidity(''); // Clear custom error if valid
    }
    usError.textContent = username.validationMessage;
    return username.validity.valid;
};

function validateEmail() {
    if (email.validity.typeMismatch) {
        email.setCustomValidity('Please enter a valid email address, for example, name@example.com.');
    } else if (email.validity.valueMissing) {
        email.setCustomValidity('We need your email address to contact you!');
    }
    else {
        email.setCustomValidity(''); // Clear custom error if valid
    }
    emailError.textContent = email.validationMessage;
    return email.validity.valid;
};

function validatePassword() {
    if (password.validity.valueMissing) {
        password.setCustomValidity('Please enter a valid password.');
    } else if (password.validity.patternMismatch) {
        password.setCustomValidity('Password does not meet the requirements.');
    }
    else {
        password.setCustomValidity(''); // Clear custom error if valid
    }
    pwError.textContent = password.validationMessage;
    return password.validity.valid;

};

function validateConfirmPassword() {
    if (confirmPassword.validity.valueMissing) {
        confirmPassword.setCustomValidity('Please confirm your password.');
    } else if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Passwords do not match.');
    }
    else {
        confirmPassword.setCustomValidity(''); // Clear custom error if valid
    }
    cpwError.textContent = confirmPassword.validationMessage;
    return confirmPassword.validity.valid;

};

//Prevent default submit action + store username upon successful submit + form reset
//If invalid input, focus on first invalid input
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userValid = validateUsername();
    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    const confirmPasswordValid = validateConfirmPassword();
    if (userValid && emailValid && passwordValid && confirmPasswordValid) {
        localStorage.setItem('username', username.value);
        alert("Successfully registered - thank you!")
        form.reset();
        loadSavedUsername();
    }
    else {
        if (!userValid) {
            username.focus();
        } else if (!emailValid) {
            email.focus();
        } else if (!passwordValid) {
            password.focus();
        } else {
            confirmPassword.focus();
        }
    }
});