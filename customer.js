// =========================================
// CRMPro Customer Management
// =========================================

// Protect Page
if (!isLoggedIn()) {
    window.location.href = "index.html";
}

// =========================================
// Elements
// =========================================

const modal = document.getElementById("customerModal");
const addBtn = document.getElementById("addCustomerBtn");
const closeBtn = document.getElementById("closeModal");
const form = document.getElementById("customerForm");
const table = document.getElementById("customerTable");
const searchInput = document.getElementById("searchInput");
const logoutBtn = document.getElementById("logout");

// Inputs
const customerId = document.getElementById("customerId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const companyInput = document.getElementById("company");
const addressInput = document.getElementById("address");

// =========================================
// Data
// =========================================

let customers = getStorage("customers");

// =========================================
// Open Modal
// =========================================

if (addBtn) {
    addBtn.onclick = () => {

        form.reset();

        customerId.value = "";

        document.getElementById("modalTitle").innerText = "Add Customer";

        modal.classList.add("active");

    };
}

// =========================================
// Close Modal
// =========================================

if (closeBtn) {
    closeBtn.onclick = () => {

        modal.classList.remove("active");

    };
}

// Close Modal on Outside Click

window.onclick = (e) => {

    if (e.target === modal) {

        modal.classList.remove("active");

    }

};

// =========================================
// Save Customer
// =========================================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const phone = phoneInput.value.trim();
    const company = companyInput.value.trim();
    const address = addressInput.value.trim();

    // Validation

    if (!name || !email || !phone || !company) {

        alert("Please fill all required fields.");

        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Invalid email address.");

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Phone number must contain exactly 10 digits.");

        return;

    }

    // Duplicate Email

    const duplicate = customers.find(customer =>

        customer.email.toLowerCase() === email &&
        customer.id !== customerId.value

    );

    if (duplicate) {

        alert("Email already exists.");

        return;

    }

    // Add Customer

    if (customerId.value === "") {

        customers.push({

            id: "CUS-" + Date.now(),

            name,

            email,

            phone,

            company,

            address,

            status: "Active"

        });

    }

    // Edit Customer

    else {

        customers = customers.map(customer => {

            if (customer.id === customerId.value) {

                return {

                    ...customer,

                    name,

                    email,

                    phone,

                    company,

                    address

                };

            }

            return customer;

        });

    }

    saveStorage("customers", customers);

    modal.classList.remove("active");

    renderCustomers();

});

// =========================================
// Render Customers
// =========================================

function renderCustomers(data = customers) {

    if (!table) return;

    if (data.length === 0) {

        table.innerHTML = `
        <tr>
            <td colspan="7" style="text-align:center;">
                No Customers Found
            </td>
        </tr>
        `;

        return;

    }

    let rows = "";

    data.forEach(customer => {

        rows += `

        <tr>

            <td>${customer.id}</td>

            <td>${customer.name}</td>

            <td>${customer.email}</td>

            <td>${customer.phone}</td>

            <td>${customer.company}</td>

            <td>

                <span class="status active-status">

                    ${customer.status}

                </span>

            </td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editCustomer('${customer.id}')">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteCustomer('${customer.id}')">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

    table.innerHTML = rows;

}

renderCustomers();

// =========================================
// Edit Customer
// =========================================

function editCustomer(id) {

    const customer = customers.find(c => c.id === id);

    if (!customer) return;

    customerId.value = customer.id;
    nameInput.value = customer.name;
    emailInput.value = customer.email;
    phoneInput.value = customer.phone;
    companyInput.value = customer.company;
    addressInput.value = customer.address;

    document.getElementById("modalTitle").innerText = "Edit Customer";

    modal.classList.add("active");

}

// =========================================
// Delete Customer
// =========================================

function deleteCustomer(id) {

    if (!confirm("Delete this customer?")) return;

    customers = customers.filter(customer => customer.id !== id);

    saveStorage("customers", customers);

    renderCustomers();

}

// =========================================
// Search Customer
// =========================================

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const keyword = searchInput.value.toLowerCase();

        const filtered = customers.filter(customer =>

            customer.name.toLowerCase().includes(keyword) ||

            customer.email.toLowerCase().includes(keyword) ||

            customer.company.toLowerCase().includes(keyword)

        );

        renderCustomers(filtered);

    });

}

// =========================================
// Logout
// =========================================

if (logoutBtn) {

    logoutBtn.onclick = () => {

        if (!confirm("Logout from CRMPro?")) return;

        removeStorage("crmLoggedIn");
        removeStorage("crmUser");
        removeStorage("crmUserEmail");

        window.location.href = "index.html";

    };

}