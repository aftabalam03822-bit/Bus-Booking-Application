// ================= GET BOOKING DATA =================

let bookingData =
    localStorage.getItem("bookingData");


// ================= CHECK BOOKING =================

if (bookingData === null) {

    alert("No booking found");

    window.location.href =
        "./index.html";

} else {


    // Convert JSON string to JavaScript object

    let booking =
        JSON.parse(bookingData);


    console.log(booking);


    // ================= BOOKING ID =================

    document.getElementById("bookingId").textContent =
        booking.bookingId;


    // ================= BUS DETAILS =================

    document.getElementById("operator").textContent =
        booking.bus.operator;


    document.getElementById("busType").textContent =
        booking.bus.type;


    document.getElementById("from").textContent =
        booking.bus.from;


    document.getElementById("to").textContent =
        booking.bus.to;


    // ================= JOURNEY DETAILS =================

    document.getElementById("journeyDate").textContent =
        booking.journeyDate;


    document.getElementById("timing").textContent =
        `${booking.bus.departure} → ${booking.bus.arrival}`;


    // ================= SEAT COUNT =================

    document.getElementById("seatCount").textContent =
        booking.selectedSeats.length;


    // ================= TOTAL AMOUNT =================

    document.getElementById("totalAmount").textContent =
        booking.totalAmount;


    // ================= PASSENGERS =================

    let passengerDetails =
        document.getElementById("passengerDetails");


    booking.passengers.forEach((passenger) => {

        let passengerDiv =
            document.createElement("div");


        passengerDiv.classList.add("passenger");


        passengerDiv.innerHTML = `

            <div>

                <strong>
                    ${passenger.name}
                </strong>

                <p>
                    Age: ${passenger.age}
                    |
                    ${passenger.gender}
                </p>

            </div>


            <strong>
                Seat ${passenger.seatNumber}
            </strong>

        `;


        passengerDetails.append(passengerDiv);

    });


    // ================= PRINT TICKET =================

    let printTicket =
        document.getElementById("printTicket");


    printTicket.addEventListener(
        "click",

        () => {

            window.print();

        }

    );


    // ================= LOGOUT =================

    let logoutBtn =
        document.getElementById("logoutBtn");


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
