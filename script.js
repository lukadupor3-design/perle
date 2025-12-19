document.getElementById("reservation-form").addEventListener("submit", function(event) {
    event.preventDefault();  // Verhindert das Absenden des Formulars


    // Formularfelder
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;


    // Validierung: Wenn alle Felder ausgefüllt sind
    if (name && email && phone && date && time && guests) {
        document.getElementById("reservation-message").textContent = "Danke für deine Reservierung! Wir freuen uns, dich bei uns begrüßen zu dürfen.";
        document.getElementById("reservation-message").style.color = "green";
        // Hier könnte man auch die Daten an einen Server senden, wenn nötig
        document.getElementById("reservation-form").reset();  // Formular zurücksetzen
    } else {
        document.getElementById("reservation-message").textContent = "Bitte fülle alle Felder aus.";
        document.getElementById("reservation-message").style.color = "red";
    }
});