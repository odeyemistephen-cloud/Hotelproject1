const header = document.querySelector("header");
const mobileIcon = document.getElementById("mobile-icon");
const navLinks = document.querySelector(".nav-links");
const scrollTop = document.getElementById("scrollTop");
const mobileIconGlyph = mobileIcon?.querySelector("i");


// =====================================
// MOBILE MENU
// =====================================

mobileIcon?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    mobileIconGlyph?.classList.toggle("ri-menu-line", !isOpen);
    mobileIconGlyph?.classList.toggle("ri-close-line", isOpen);
    mobileIcon.setAttribute("aria-expanded", String(isOpen));
    mobileIcon.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});


// =====================================
// CLOSE MOBILE MENU
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        mobileIconGlyph?.classList.remove("ri-close-line");
        mobileIconGlyph?.classList.add("ri-menu-line");
        mobileIcon?.setAttribute("aria-expanded", "false");
        mobileIcon?.setAttribute("aria-label", "Open navigation menu");
    });
});


// =====================================
// HEADER ON SCROLL
// =====================================

window.addEventListener("scroll", () => {
    header?.classList.toggle("active", window.scrollY > 50);
    scrollTop?.classList.toggle("show", window.scrollY > 500);
});


// =====================================
// SCROLL TOP CLICK
// =====================================

scrollTop?.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// BOOKING FORM
// =====================================

const bookingForm = document.querySelector(".booking form");
const arrivalInput = document.getElementById("arrival");
const departureInput = document.getElementById("departure");
const guestsInput = document.getElementById("guests");

const today = new Date().toISOString().split("T")[0];
arrivalInput.min = today;
departureInput.min = today;

arrivalInput.addEventListener("change", () => {
    departureInput.min = arrivalInput.value || today;

    if (departureInput.value && departureInput.value <= arrivalInput.value) {
        departureInput.value = "";
    }
});

bookingForm?.addEventListener("submit", (event) => {

    event.preventDefault();

    const arrival = arrivalInput.value;
    const departure = departureInput.value;
    const guests = guestsInput.value;

    if (!arrival || !departure || !guests) {
        alert("Please complete all booking fields.");
        return;
    }

    if (new Date(departure) <= new Date(arrival)) {
        alert("Departure date must be after the arrival date.");
        return;
    }

    alert(
        `Booking request received!\n\n` +
        `Arrival: ${arrival}\n` +
        `Departure: ${departure}\n` +
        `Guests: ${guests}`
    );

});