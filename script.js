// script.js - Passenger side logic

function submitComplaint() {
    // Input values-ah edukirom
    const busNo = document.getElementById('busNo').value.trim();
    const type = document.getElementById('complaintType').value;
    const desc = document.getElementById('description').value.trim();

    // Empty-ah irukanu check pandrom
    if (busNo === "" || desc === "") {
        alert("Please fill all the details macha! 😊");
        return;
    }

    // Complaint data-va oru object-ah ready pandrom
    const complaintData = {
        bus: busNo,
        type: type,
        description: desc,
        status: "Pending",
        time: new Date().toLocaleTimeString()
    };

    // Browser memory-la (localStorage) save pandrom
    // Itha thaan Admin page check panni 'New Alert' kaattum
    let complaints = JSON.parse(localStorage.getItem('allComplaints')) || [];
    complaints.push(complaintData);
    localStorage.setItem('allComplaints', JSON.stringify(complaints));

    // Success Message
    alert("Complaint Registered Successfully! Admin notified. ✅");

    // Form-ah clear pandrom
    document.getElementById('busNo').value = "";
    document.getElementById('description').value = "";
}