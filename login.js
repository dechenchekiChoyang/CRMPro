// ======================================
// CRMPro Login System
// ======================================

// DOM Elements
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// ================================
// Show / Hide Password
// ================================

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

// ================================
// Email Validation
// ================================

function isValidEmail(mail) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
}

// ================================
// Login
// ================================

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const userEmail = email.value.trim().toLowerCase();
    const userPassword = password.value.trim();

    if (!userEmail || !userPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if (!isValidEmail(userEmail)) {
        alert("Please enter a valid email.");
        return;
    }

    // Get all registered users
    const users = getStorage("crmUsers");

    if (users.length === 0) {
        alert("No account found. Please register first.");
        return;
    }

    // Find matching user
    const loggedInUser = users.find(user =>
        user.email === userEmail &&
        user.password === userPassword
    );

    if (loggedInUser) {

        localStorage.setItem("crmLoggedIn", "true");
        localStorage.setItem("crmUser", loggedInUser.name);
        localStorage.setItem("crmUserEmail", loggedInUser.email);

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Email or Password");

    }

});

// ================================
// Auto Login
// ================================

if (localStorage.getItem("crmLoggedIn") === "true") {

    window.location.href = "dashboard.html";

}