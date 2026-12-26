// ==================================
// NESCAFE COFFEE HOUSE JAVASCRIPT
// ==================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// Close menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// 2. WHATSAPP SETTINGS

// Replace this with the real cafe WhatsApp number.
// Example: 96170123456

const whatsappNumber = "961XXXXXXXXX";


// 3. WHATSAPP ORDER FUNCTION

function sendWhatsAppMessage(productName) {

    if (whatsappNumber.includes("X")) {
        alert(
            "Please add the cafe WhatsApp number in script.js first."
        );
        return;
    }

    const message =
        "Hello! I would like to order: " + productName;

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}


// 4. ORDER BUTTONS

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName = button.dataset.product;

        sendWhatsAppMessage(productName);

    });

});


// 5. CONTACT WHATSAPP BUTTON

const whatsappContact =
    document.getElementById("whatsappContact");

whatsappContact.addEventListener("click", function() {

    sendWhatsAppMessage("I would like to contact the coffee house");

});


// 6. CONSOLE MESSAGE

console.log("NESCAFÉ Coffee House website is running!");
