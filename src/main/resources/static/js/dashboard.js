document.addEventListener("DOMContentLoaded", function () {

    console.log("=================================");
    console.log("SecureAuth dashboard.js loaded");
    console.log("=================================");


    // =====================================================
    // GET AUTHENTICATION DATA
    // =====================================================

    const token = localStorage.getItem("authToken");

    const userId = localStorage.getItem("userId");

    const userName =
        localStorage.getItem("userName");

    const userEmail =
        localStorage.getItem("userEmail");

    const userRole =
        localStorage.getItem("userRole");


    console.log("Token exists:", !!token);
    console.log("User ID:", userId);
    console.log("User Name:", userName);
    console.log("User Email:", userEmail);
    console.log("User Role:", userRole);


    // =====================================================
    // CHECK LOGIN
    // =====================================================

    if (!token) {

        console.warn(
            "No authentication token found."
        );

        alert(
            "Your session has expired. Please login again."
        );

        window.location.href =
            "/login.html";

        return;
    }


    // =====================================================
    // HELPER FUNCTION
    // =====================================================

    function setText(id, value) {

        const element =
            document.getElementById(id);

        if (element) {

            element.textContent =
                value || "";

        } else {

            console.warn(
                "Element not found:",
                id
            );

        }
    }


    // =====================================================
    // DISPLAY USER INFORMATION
    // =====================================================

    const displayName =
        userName || "User";

    const displayEmail =
        userEmail || "No email available";

    const displayRole =
        userRole || "USER";


    // Header
    setText(
        "headerUserName",
        displayName
    );

    setText(
        "headerUserEmail",
        displayEmail
    );


    // Welcome
    setText(
        "welcomeUserName",
        displayName
    );


    // Account
    setText(
        "accountName",
        displayName
    );

    setText(
        "accountEmail",
        displayEmail
    );


    // Account details
    setText(
        "detailName",
        displayName
    );

    setText(
        "detailEmail",
        displayEmail
    );

    setText(
        "detailRole",
        displayRole
    );


    // =====================================================
    // LOGOUT
    // =====================================================

    const logoutButton =
        document.getElementById(
            "logoutButton"
        );


    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function () {

                console.log(
                    "Logout button clicked."
                );


                const confirmLogout =
                    confirm(
                        "Are you sure you want to sign out?"
                    );


                if (!confirmLogout) {
                    return;
                }


                // Remove authentication data

                localStorage.removeItem(
                    "authToken"
                );

                localStorage.removeItem(
                    "userId"
                );

                localStorage.removeItem(
                    "userName"
                );

                localStorage.removeItem(
                    "userEmail"
                );

                localStorage.removeItem(
                    "userRole"
                );


                console.log(
                    "Authentication data removed."
                );


                // Redirect to login

                window.location.href =
                    "/login.html";

            }
        );

    }


    // =====================================================
    // MOBILE MENU
    // =====================================================

    const mobileMenuButton =
        document.getElementById(
            "mobileMenuButton"
        );

    const dashboardSidebar =
        document.getElementById(
            "dashboardSidebar"
        );


    if (
        mobileMenuButton &&
        dashboardSidebar
    ) {

        mobileMenuButton.addEventListener(
            "click",
            function () {

                dashboardSidebar.classList.toggle(
                    "mobile-open"
                );

            }
        );

    }


    // =====================================================
    // CLOSE MOBILE SIDEBAR WHEN LINK IS CLICKED
    // =====================================================

    const navigationLinks =
        document.querySelectorAll(
            ".dashboard-nav-link"
        );


    navigationLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    if (dashboardSidebar) {

                        dashboardSidebar.classList.remove(
                            "mobile-open"
                        );

                    }

                }
            );

        }
    );


    // =====================================================
    // SECURITY CHECK
    // =====================================================

    const secureSession =
        document.querySelector(
            ".secure-session"
        );


    if (secureSession) {

        secureSession.title =
            "Authenticated using JWT";

    }


    // =====================================================
    // PAGE INITIALIZED
    // =====================================================

    console.log(
        "SecureAuth dashboard initialized successfully."
    );

});