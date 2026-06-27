// ==============================
// AdventureX Booking JavaScript
// ==============================

// Booking Form Validation

const bookingForm = document.querySelector(".booking-container form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("🎉 Thank you! Your booking request has been submitted successfully. Our team will contact you shortly.");

        bookingForm.reset();

    });

}

// ==============================
// Digital Waiver Validation
// ==============================

const waiverForm = document.querySelector(".waiver-container form");

if (waiverForm) {

    waiverForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Digital Waiver Submitted Successfully!");

        waiverForm.reset();

    });

}

// ==============================
// Navbar Shadow
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});

// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ==============================
// Page Animation
// ==============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

console.log("AdventureX Booking Page Loaded Successfully");