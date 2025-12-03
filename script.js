// SAVE PATIENT RECORD
const form = document.getElementById("patientForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const patient = {
            name: document.getElementById("name").value,
            age: document.getElementById("age").value,
            disease: document.getElementById("disease").value,
            phone: document.getElementById("phone").value
        };

        let records = JSON.parse(localStorage.getItem("patients")) || [];
        records.push(patient);

        localStorage.setItem("patients", JSON.stringify(records));

        alert("Patient record saved successfully!");

        form.reset();
    });
}

// SHOW RECORDS ON VIEW PAGE
const tableBody = document.querySelector("#recordsTable tbody");

if (tableBody) {
    let records = JSON.parse(localStorage.getItem("patients")) || [];

    records.forEach(p => {
        let row = `
            <tr>
                <td>${p.name}</td>
                <td>${p.age}</td>
                <td>${p.disease}</td>
                <td>${p.phone}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// SEARCH FUNCTION
function searchPatient() {
    let filter = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#recordsTable tbody tr");

    rows.forEach(row => {
        let name = row.querySelector("td").textContent.toLowerCase();
        row.style.display = name.includes(filter) ? "" : "none";
    });
}