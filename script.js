// College Event Registration Portal

const MAX_SEATS = 50;

// Load saved registration data
let registrations = JSON.parse(
    localStorage.getItem("eventRegistrations") || "[]"
);

// Get registration form
const form = document.getElementById("regForm");

// Save registration data
function saveData() {
    localStorage.setItem(
        "eventRegistrations",
        JSON.stringify(registrations)
    );
}

// Display registered students
function displayRegistrations(list = registrations) {

    document.getElementById("total").textContent =
        registrations.length;

    document.getElementById("seats").textContent =
        Math.max(0, MAX_SEATS - registrations.length);

    const rows = document.getElementById("rows");

    rows.innerHTML = "";

    document.getElementById("empty").style.display =
        list.length === 0 ? "block" : "none";

    list.forEach(function(student) {

        const tr = document.createElement("tr");

        const values = [
            student.name,
            student.roll,
            student.event,
            student.email
        ];

        values.forEach(function(value) {

            const td = document.createElement("td");

            td.textContent = value;

            tr.appendChild(td);

        });

        // Create cancel button
        const action = document.createElement("td");

        const button = document.createElement("button");

        button.textContent = "Cancel";

        button.className = "cancel";

        button.onclick = function() {

            removeRegistration(student.id);

        };

        action.appendChild(button);

        tr.appendChild(action);

        rows.appendChild(tr);

    });
}


// Register a new student
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (registrations.length >= MAX_SEATS) {

        alert("Sorry! All seats are booked.");

        return;

    }

    const name = document.getElementById("name").value.trim();

    const roll = document.getElementById("roll").value.trim();

    const email = document.getElementById("email").value.trim();

    const selectedEvent = document.getElementById("event").value;


    // Check duplicate roll number
    const alreadyRegistered = registrations.some(function(student) {

        return student.roll.toLowerCase() === roll.toLowerCase();

    });

    if (alreadyRegistered) {

        alert("This roll number is already registered!");

        return;

    }


    // Create student record
    const student = {

        id: Date.now(),

        name: name,

        roll: roll,

        email: email,

        event: selectedEvent,

        pass: "EVT" + Date.now().toString().slice(-6)

    };


    registrations.push(student);

    saveData();

    displayRegistrations();

    showEntryPass(student);

    form.reset();

    alert("Registration Successful!");

});


// Generate entry pass
function showEntryPass(student) {

    const area = document.getElementById("passArea");

    area.innerHTML = "";

    const box = document.createElement("div");

    box.className = "pass";

    const heading = document.createElement("h3");

    heading.textContent = "Registration Successful!";

    box.appendChild(heading);


    const details = [

        ["Student Name", student.name],

        ["Roll Number", student.roll],

        ["Event", student.event],

        ["Pass ID", student.pass]

    ];


    details.forEach(function(item) {

        const p = document.createElement("p");

        p.textContent = item[0] + ": " + item[1];

        box.appendChild(p);

    });


    const printButton = document.createElement("button");

    printButton.textContent = "Print Entry Pass";

    printButton.className = "primary no-print";

    printButton.onclick = function() {

        window.print();

    };

    box.appendChild(printButton);

    area.appendChild(box);

}


// Cancel student registration
function removeRegistration(id) {

    const confirmDelete = confirm(
        "Are you sure you want to cancel this registration?"
    );

    if (confirmDelete) {

        registrations = registrations.filter(function(student) {

            return student.id !== id;

        });

        saveData();

        displayRegistrations();

    }

}


// Search students
document.getElementById("search").addEventListener("input", function() {

    const query = this.value.toLowerCase();

    const filtered = registrations.filter(function(student) {

        return (

            student.name.toLowerCase().includes(query) ||

            student.roll.toLowerCase().includes(query) ||

            student.event.toLowerCase().includes(query)

        );

    });

    displayRegistrations(filtered);

});


// Display saved records when page opens
displayRegistrations();