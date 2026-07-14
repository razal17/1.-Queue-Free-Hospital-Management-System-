const form = document.getElementById("appointmentForm");
const queueList = document.getElementById("queueList");
const notification = document.getElementById("notification");

let queueNumber = 1;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const patientName =
        document.getElementById("patientName").value;

    const doctor =
        document.getElementById("doctor").value;

    const listItem = document.createElement("li");

    listItem.textContent =
        "Queue #" + queueNumber +
        " - " + patientName +
        " (" + doctor + ")";

    queueList.appendChild(listItem);

    notification.textContent =
        "Appointment booked successfully! Queue Number: "
        + queueNumber;

    queueNumber++;

    form.reset();
});