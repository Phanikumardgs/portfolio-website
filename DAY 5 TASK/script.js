// ===============================
// REGISTER
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;

        // Create user object
        const user = {
            name: name,
            email: email,
            password: password
        };

        // Store user in localStorage
        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration successful!");

        // Navigate to login page
        window.location.href = "login.html";
    });
}


// ===============================
// LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        // Get user from localStorage
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {

            document.getElementById("loginMessage").textContent =
                "No account found. Please register first.";

            return;
        }

        // Convert JSON string back to object
        const user = JSON.parse(storedUser);

        // Check email and password
        if (
            email === user.email &&
            password === user.password
        ) {

            // Store login status
            localStorage.setItem("isLoggedIn", "true");

            // Navigate to home
            window.location.href = "home.html";

        } else {

            document.getElementById("loginMessage").textContent =
                "Invalid email or password.";

        }
    });
}


// ===============================
// HOME PAGE
// ===============================

const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const storedUser = localStorage.getItem("user");

    // If user is not logged in
    if (isLoggedIn !== "true") {

        window.location.href = "login.html";

    } else {

        const user = JSON.parse(storedUser);

        welcomeUser.textContent =
            "Welcome, " + user.name + "!";
    }
}


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "login.html";
}