let signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", (e) => {

    // Prevent page refresh
    e.preventDefault();

    // Get input values
    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check empty fields
    if (
        name === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Please enter all your details");
        return;
    }


    // Check password matching
    if (password !== confirmPassword) {

        alert("Passwords do not match");
        return;
    }


    // Create user object
    let signUpData = {

        name: name,
        email: email,
        password: password

    };


    // Store user data in localStorage
    localStorage.setItem(
        "userData",
        JSON.stringify(signUpData)
    );


    // Success message
    alert("Account Created Successfully!");


    // Redirect to login page
    window.location.href = "./login.html";

});