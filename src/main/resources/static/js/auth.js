/* =========================================================
   SecureAuth - Common Authentication Utilities
   ========================================================= */

const API_BASE = "/api/auth";

function getToken() {
    return localStorage.getItem("authToken");
}

function saveToken(token) {
    if (token) {
        localStorage.setItem("authToken", token);
    }
}

function removeToken() {
    localStorage.removeItem("authToken");
}

function isLoggedIn() {
    return !!getToken();
}

function authHeaders() {
    const token = getToken();

    return token
        ? {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        }
        : {
            "Content-Type": "application/json"
        };
}

function requireLogin() {
    if (!isLoggedIn()) {
        window.location.href = "/login.html";
    }
}

function redirectIfLoggedIn() {
    if (isLoggedIn()) {
        window.location.href = "/dashboard.html";
    }
}

function showMessage(elementId, message, type = "error") {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.className = "form-message " + type;
    element.style.display = "block";
}

function hideMessage(elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.style.display = "none";
    }
}