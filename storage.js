// ===============================
// CRMPro Storage Utility
// ===============================

// Get Data
function getStorage(key){

    return JSON.parse(localStorage.getItem(key)) || [];

}

// Save Data
function saveStorage(key,data){

    localStorage.setItem(

        key,

        JSON.stringify(data)

    );

}

// Remove Data
function removeStorage(key){

    localStorage.removeItem(key);

}

// Clear All
function clearStorage(){

    localStorage.clear();

}

// Check Login
function isLoggedIn(){

    return localStorage.getItem("crmLoggedIn")==="true";

}

// Get Logged User
function getLoggedUser(){

    return localStorage.getItem("crmUser");

}