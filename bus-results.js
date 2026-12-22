// Get search data from localStorage
let searchData = localStorage.getItem("searchData");


// Check whether search data exists
if (searchData === null) {

    alert("Please provide search details");

    window.location.href = "./index.html";

} else {

    // Convert JSON string to JavaScript object
    let search = JSON.parse(searchData);


    // Get HTML elements
    let route = document.getElementById("route");
    let date = document.getElementById("date");
    let busCount = document.getElementById("busCount");
    let busContainer = document.getElementById("busContainer");
    let logoutBtn = document.getElementById("logoutBtn");


    // Display route and date
    route.textContent = `${search.from} → ${search.to}`;

    date.textContent = search.journeyDate;


    // ================= LOGOUT =================

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("loggedInUser");

        alert("Logged out successfully");

        window.location.href = "./login.html";

    });


    // ================= GET BUS DATA =================

    async function getData() {

        try {

            // Fetch JSON data
           let response = await fetch("./data/data.json");


            // Check response
            if (!response.ok) {
                throw new Error("Failed to load bus data");
            }


            // Convert JSON to JavaScript object
            let busesData = await response.json();
            console.log(busesData);
            console.log(Array.isArray(busesData));


            // Filter buses
            let filteredBuses = busesData.filter((bus) => {

                return (
                    bus.from.toLowerCase() ===
                    search.from.toLowerCase() &&

                    bus.to.toLowerCase() ===
                    search.to.toLowerCase()
                );

            });


            // Display bus count
            busCount.textContent =
                `${filteredBuses.length} buses found`;


            // ================= NO BUSES =================

            if (filteredBuses.length === 0) {

                busContainer.innerHTML = `

                    <div class="no-bus">

                        <h3>No Buses Available</h3>

                        <p>
                            No buses found from
                            ${search.from} to ${search.to}.
                        </p>

                        <p>
                            Please modify your search and try again.
                        </p>

                    </div>

                `;

                return;
            }


            // ================= DISPLAY BUSES =================

            filteredBuses.forEach((bus) => {

                // Create bus card
                let busCard = document.createElement("div");

                busCard.classList.add("bus-card");


                // Add bus information
                busCard.innerHTML = `

                    <div class="bus-info">

                        <h3>${bus.operator}</h3>

                        <p>${bus.type}</p>

                    </div>


                    <div class="bus-time">

                        <strong>${bus.departure}</strong>

                        <span> → </span>

                        <strong>${bus.arrival}</strong>

                    </div>


                    <div class="bus-price">

                        <h3>₹ ${bus.price}</h3>

                        <p>Per Seat</p>

                    </div>


                    <div class="bus-seats">

                        <p>
                            ${bus.availableSeats} Seats Available
                        </p>

                    </div>


                    <button class="select-seat">
                        Select
                    </button>

                `;


                // Add card to container
                busContainer.append(busCard);


                // Get Select button
                let selectSeatButton =
                    busCard.querySelector(".select-seat");


                // Select bus
                selectSeatButton.addEventListener("click", () => {

                   // Create seat data
let seats = [];

let busType = bus.type.toLowerCase();

if (busType.includes("seater + sleeper")) {

    // 20 seating seats
    for (let i = 1; i <= 20; i++) {
        seats.push({
            number: "S" + i,
            status: "available"
        });
    }

    // 10 sleeper seats
    for (let i = 1; i <= 10; i++) {
        seats.push({
            number: "L" + i,
            status: "available"
        });
    }

} else if (busType.includes("sleeper")) {

    for (let i = 1; i <= 20; i++) {
        seats.push({
            number: "L" + i,
            status: "available"
        });
    }

} else {

    for (let i = 1; i <= 40; i++) {
        seats.push({
            number: "S" + i,
            status: "available"
        });
    }

}

// Add seats to selected bus
let selectedBus = {
    ...bus,
    seats: seats
};

// Store selected bus
localStorage.setItem(
    "selectedBus",
    JSON.stringify(selectedBus)
);


                    // Go to seat selection page
                    window.location.href =
                        "./seat-selection.html";

                });

            });

        } catch (error) {

            console.error(error);


            busContainer.innerHTML = `

                <div class="no-bus">

                    <h3>Error Loading Buses</h3>

                    <p>
                        Unable to load bus information.
                    </p>

                </div>

            `;

        }

    }


    // Call function
    getData();

}
