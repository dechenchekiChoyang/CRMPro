// ======================================
// CRMPro Register System
// ======================================

// DOM Elements
const registerForm = document.getElementById("registerForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

// ===============================
// Show / Hide Password
// ===============================

togglePassword.addEventListener("click", () => {

    const icon = togglePassword.querySelector("i");

    if (password.type === "password") {

        password.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");

    }

});

// ===============================
// Show / Hide Confirm Password
// ===============================

toggleConfirmPassword.addEventListener("click", () => {

    const icon = toggleConfirmPassword.querySelector("i");

    if (confirmPassword.type === "password") {

        confirmPassword.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        confirmPassword.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");

    }

});

// ===============================
// Register
// ===============================

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const userPassword = password.value.trim();
    const confirm = confirmPassword.value.trim();

    if (!name || !email || !userPassword || !confirm) {
        alert("Please fill in all fields.");
        return;
    }

    if (userPassword.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    if (userPassword !== confirm) {
        alert("Passwords do not match.");
        return;
    }

    // Get all registered users
    const users = getStorage("crmUsers");

    // Check duplicate email
    const emailExists = users.some(user => user.email === email);

    if (emailExists) {
        alert("This email is already registered.");
        return;
    }

    // Create new user
    const newUser = {
        name,
        email,
        password: userPassword
    };

    users.push(newUser);

    // Save users
    saveStorage("crmUsers", users);

    alert("Account created successfully!");

    registerForm.reset();

    window.location.href = "index.html";

});