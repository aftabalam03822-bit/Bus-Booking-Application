let loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", (e) => {

    // Prevent page refresh
    e.preventDefault();

    // Get user input
    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value;


    // Check empty fields
    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }


    // Get signup data from localStorage
    let savedUser = localStorage.getItem("userData");


    // Check whether account exists
    if (savedUser === null) {
        alert("No account found. Please sign up first.");
        return;
    }


    // Convert JSON string to JavaScript object
    let user = JSON.parse(savedUser);


    // Check email and password
    if (email === user.email && password === user.password) {

        // Save logged-in user
        localStorage.setItem(
            "loggedInUser",
            JSON.stringify({
                name: user.name,
                email: user.email
            })
        );

        alert("Login successful!");

        // Redirect to home page
        window.location.href = "./index.html";

    } else {

        alert("Invalid email or password");

    }

});
