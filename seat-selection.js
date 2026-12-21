// Get selected bus
let selectedBusData =
    localStorage.getItem("selectedBus");


// Check whether a bus was selected

if (selectedBusData === null) {

    alert("Please select a bus");

    window.location.href =
        "./bus-results.html";

} else {

    // Convert JSON to JavaScript object

    let selectedBus =
        JSON.parse(selectedBusData);


    // ================= GET ELEMENTS =================

    let busName =
        document.getElementById("busName");

    let busType =
        document.getElementById("busType");

    let route =
        document.getElementById("route");

    let time =
        document.getElementById("time");

    let seatContainer =
        document.getElementById("seatContainer");

    let seatCount =
        document.getElementById("seatCount");

    let totalPrice =
        document.getElementById("totalPrice");

    let continueButton =
        document.getElementById("continueButton");

    let logoutBtn =
        document.getElementById("logoutBtn");


    // ================= DISPLAY BUS DETAILS =================

    busName.textContent =
        selectedBus.operator;

    busType.textContent =
        selectedBus.type;

    route.textContent =
        `${selectedBus.from} → ${selectedBus.to}`;

    time.textContent =
        `Departure: ${selectedBus.departure}
         → Arrival: ${selectedBus.arrival}`;


    // ================= SELECTED SEATS =================

    let selectedSeats = [];


    // ================= CREATE SEATS =================

    selectedBus.seats.forEach((seat) => {

        // Create button

        let seatElement =
            document.createElement("button");


        seatElement.type = "button";


        // Add seat class

        seatElement.classList.add("seat");


        // Seat number

        seatElement.textContent =
            seat.number;


        // ================= BOOKED SEAT =================

        if (seat.status === "booked") {

            seatElement.classList.add("booked");

            seatElement.disabled = true;

        }


        // ================= AVAILABLE SEAT =================

        else {

            seatElement.addEventListener(
                "click",
                () => {

                    // Check whether seat is selected

                    let seatAlreadySelected =
                        selectedSeats.some((item) => {

                            return (
                                item.number ===
                                seat.number
                            );

                        });


                    // Select seat

                    if (!seatAlreadySelected) {

                        selectedSeats.push(seat);

                        seatElement.classList.add(
                            "selected"
                        );

                    }


                    // Remove selected seat

                    else {

                        selectedSeats =
                            selectedSeats.filter(
                                (item) => {

                                    return (
                                        item.number !==
                                        seat.number
                                    );

                                }
                            );


                        seatElement.classList.remove(
                            "selected"
                        );

                    }


                    // ================= UPDATE SUMMARY =================

                    seatCount.textContent =
                        selectedSeats.length;


                    totalPrice.textContent =
                        selectedSeats.length *
                        Number(selectedBus.price);

                }
            );

        }


        // Add seat to container

        seatContainer.append(seatElement);

    });


    // ================= CONTINUE BUTTON =================

    continueButton.addEventListener(
        "click",
        () => {

            // Check seat selection

            if (selectedSeats.length === 0) {

                alert(
                    "Please select at least one seat"
                );

                return;

            }


            // Save selected seats

            localStorage.setItem(
                "selectedSeats",
                JSON.stringify(selectedSeats)
            );


            // Go to booking page

            window.location.href =
                "./booking.html";

        }
    );


    // ================= LOGOUT =================

    logoutBtn.addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                "loggedInUser"
            );


            alert("Logged out successfully");


            window.location.href =
                "./login.html";

        }
    );

}