// Get logged-in user
let loggedInUser = localStorage.getItem("loggedInUser");

// Check whether user is logged in
if (loggedInUser === null) {

    alert("Please login first");

    window.location.href = "./login.html";
}


// Search form
let searchForm = document.getElementById("searchForm");


searchForm.addEventListener("submit", (e) => {

    // Prevent page refresh
    e.preventDefault();


    // Get values
    let from = document.getElementById("from").value.trim();

    let to = document.getElementById("to").value.trim();

    let journeyDate =
        document.getElementById("journeydate").value;


    // Check empty fields
    if (
        from === "" ||
        to === "" ||
        journeyDate === ""
    ) {

        alert("Please enter all details");

        return;
    }


    // From and To cannot be the same
    if (from.toLowerCase() === to.toLowerCase()) {

        alert("From and To cannot be the same");

        return;
    }


    // Create search object
    let searchData = {

        from: from,
        to: to,
        journeyDate: journeyDate

    };


    // Store search data
    localStorage.setItem(
        "searchData",
        JSON.stringify(searchData)
    );


    // Redirect to results page
    window.location.href = "./bus-results.html";

});


// Logout functionality
let logoutBtn = document.getElementById("logoutBtn");


logoutBtn.addEventListener("click", () => {

    // Remove logged-in user
    localStorage.removeItem("loggedInUser");


    alert("Logged out successfully");


    // Redirect to login page
    window.location.href = "./login.html";

});
