// ================= GET DATA FROM LOCAL STORAGE =================

let busData =
    localStorage.getItem("selectedBus");

let seatsData =
    localStorage.getItem("selectedSeats");

let searchData =
    localStorage.getItem("searchData");


// ================= VALIDATE DATA =================

if (
    busData === null ||
    seatsData === null ||
    searchData === null
) {

    alert("Please select a bus and seats first");

    window.location.href =
        "./bus-results.html";

} else {

    // ================= CONVERT JSON =================

    let bus =
        JSON.parse(busData);

    let seats =
        JSON.parse(seatsData);

    let search =
        JSON.parse(searchData);


    // ================= CHECK SEATS =================

    if (
        !Array.isArray(seats) ||
        seats.length === 0
    ) {

        alert("Please select at least one seat");

        window.location.href =
            "./seat-selection.html";

    } else {


        // ================= DISPLAY JOURNEY DETAILS =================

        document.getElementById("operator").textContent =
            bus.operator;


        document.getElementById("busType").textContent =
            bus.type;


        document.getElementById("route").textContent =
            `${bus.from} → ${bus.to}`;


        document.getElementById("journeyDate").textContent =
            search.journeydate;


        document.getElementById("timing").textContent =
            `${bus.departure} → ${bus.arrival}`;


        document.getElementById("selectedSeats").textContent =
            seats
                .map((seat) => seat.number)
                .join(", ");


        document.getElementById("seatCount").textContent =
            seats.length;


        let totalAmount =
            seats.length *
            Number(bus.price);


        document.getElementById("totalPrice").textContent =
            totalAmount;


        // ================= PASSENGER CONTAINER =================

        let passengerContainer =
            document.getElementById(
                "passengerContainer"
            );


        // ================= CREATE PASSENGER FORMS =================

        seats.forEach((seat, index) => {

            let passengerCard =
                document.createElement("div");


            passengerCard.classList.add(
                "passenger-card"
            );


            passengerCard.innerHTML = `

                <h4>
                    Passenger ${index + 1}

                    <span>
                        Seat ${seat.number}
                    </span>
                </h4>


                <label>
                    Full Name
                </label>

                <input
                    type="text"
                    id="passengerName${index}"
                    required
                >


                <label>
                    Age
                </label>

                <input
                    type="number"
                    id="passengerAge${index}"
                    min="5"
                    max="100"
                    required
                >


                <label>
                    Gender
                </label>

                <select
                    id="passengerGender${index}"
                    required
                >

                    <option value="">
                        Select Gender
                    </option>

                    <option value="Male">
                        Male
                    </option>

                    <option value="Female">
                        Female
                    </option>

                    <option value="Other">
                        Other
                    </option>

                </select>

            `;


            passengerContainer.append(
                passengerCard
            );

        });


        // ================= BOOKING FORM =================

        let bookingForm =
            document.getElementById(
                "bookingForm"
            );


        bookingForm.addEventListener(
            "submit",

            (event) => {

                event.preventDefault();


                let passengers = [];


                // ================= GET PASSENGER DETAILS =================

                for (
                    let index = 0;
                    index < seats.length;
                    index++
                ) {

                    let name =
                        document
                            .getElementById(
                                `passengerName${index}`
                            )
                            .value
                            .trim();


                    let age =
                        Number(
                            document
                                .getElementById(
                                    `passengerAge${index}`
                                )
                                .value
                        );


                    let gender =
                        document
                            .getElementById(
                                `passengerGender${index}`
                            )
                            .value;


                    // ================= VALIDATION =================

                    if (
                        name === "" ||
                        age < 5 ||
                        age > 100 ||
                        gender === ""
                    ) {

                        alert(
                            `Please check Passenger ${index + 1} details`
                        );

                        return;

                    }


                    // ================= ADD PASSENGER =================

                    passengers.push({

                        seatNumber:
                            seats[index].number,

                        name: name,

                        age: age,

                        gender: gender

                    });

                }


                // ================= CONTACT DETAILS =================

                let contactName =
                    document
                        .getElementById("contactName")
                        .value
                        .trim();


                let email =
                    document
                        .getElementById("email")
                        .value
                        .trim();


                let phone =
                    document
                        .getElementById("phone")
                        .value
                        .trim();


                if (
                    contactName === "" ||
                    email === "" ||
                    phone === ""
                ) {

                    alert(
                        "Please enter contact details"
                    );

                    return;

                }


                // ================= CREATE BOOKING OBJECT =================

                let booking = {

                    bookingId:
                        "BUS" +
                        Date.now(),

                    bus: bus,

                    journeyDate:
                        search.journeydate,

                    passengers: passengers,

                    contact: {

                        name:
                            contactName,

                        email:
                            email,

                        phone:
                            phone

                    },

                    selectedSeats:
                        seats,

                    totalAmount:
                        totalAmount

                };


                // ================= SAVE BOOKING =================

                localStorage.setItem(
                    "bookingData",
                    JSON.stringify(booking)
                );


                // ================= SUCCESS =================

                alert(
                    "Booking Confirmed Successfully!"
                );


                // Go to confirmation page

                window.location.href =
                    "./booking-success.html";

            }

        );


        // ================= LOGOUT =================

        let logoutBtn =
            document.getElementById(
                "logoutBtn"
            );


        if (logoutBtn) {

            logoutBtn.addEventListener(
                "click",

                () => {

                    localStorage.removeItem(
                        "loggedInUser"
                    );


                    window.location.href =
                        "./login.html";

                }

            );

        }

    }

}