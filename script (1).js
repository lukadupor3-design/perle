document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();  // Verhindert das Absenden des Formulars


    // Formularfelder
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;


    // Validierung: Wenn alle Felder ausgefüllt sind
    if (name && email && message) {
        document.getElementById("contact-message").textContent = "Danke für deine Nachricht! Wir werden uns bald bei dir melden.";
        document.getElementById("contact-message").style.color = "green";
        document.getElementById("contact-form").reset();  // Formular zurücksetzen
    } else {
        document.getElementById("contact-message").textContent = "Bitte fülle alle Felder aus.";
        document.getElementById("contact-message").style.color = "red";
    }
});