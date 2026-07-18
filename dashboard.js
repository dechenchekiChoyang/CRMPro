// ======================================
// CRMPro Dashboard Script
// ======================================

// Check Login Status
if (localStorage.getItem("crmLoggedIn") !== "true") {
    window.location.href = "index.html";
}

// Get Logged-in User
const loggedInUser = localStorage.getItem("crmUser") || "Administrator";

// Update User Avatar
const profileImg = document.querySelector(".profile img");

if (profileImg) {

    profileImg.src =
        `https://ui-avatars.com/api/?name=${encodeURIComponent(loggedInUser)}&background=2563eb&color=fff`;

}
// Load Customer Count
const customerCount = document.getElementById("customerCount");

function updateCustomerCount() {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    if (customerCount) {
    customerCount.textContent = customers.length;
}
}

updateCustomerCount();

// Logout
const logoutBtn = document.getElementById("logout");


logoutBtn.addEventListener("click", () => {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        localStorage.removeItem("crmLoggedIn");
        localStorage.removeItem("crmUser");
        localStorage.removeItem("crmUserEmail");

        alert("Logged out successfully!");

        window.location.href = "index.html";
    }

});

// Dashboard Card Animation
const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {

        card.style.transition = "0.6s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, index * 150);

});
// ============================
// Customer Growth Chart
// ============================

new Chart(document.getElementById("customerChart"),{

    type:"line",

    data:{

        labels:["Jan","Feb","Mar","Apr","May","Jun"],

        datasets:[{

            label:"Customers",

            data:[8,15,24,32,45,60],

            borderColor:"#2563eb",

            backgroundColor:"rgba(37,99,235,.2)",

            fill:true,

            tension:.4

        }]

    },

    options:{

        responsive:true

    }

});

// ============================
// Lead Source Chart
// ============================

new Chart(document.getElementById("leadChart"),{

    type:"doughnut",

    data:{

        labels:["Website","Email","Facebook","Referral"],

        datasets:[{

            data:[45,20,15,20],

            backgroundColor:[

                "#2563eb",

                "#10b981",

                "#f59e0b",

                "#ef4444"

            ]

        }]

    },

    options:{

        responsive:true

    }

});