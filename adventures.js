// ======================================
// AdventureX - Adventures JavaScript
// ======================================

// Navbar Shadow

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});

// ===============================
// Dark Mode
// ===============================

const themeBtn = document.querySelector(".theme-btn");

if(themeBtn){

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

const icon = themeBtn.querySelector("i");

if(document.body.classList.contains("dark-mode")){

icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");

}

else{

icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");

}

});

}

// ===============================
// View Details Button
// ===============================

const detailButtons = document.querySelectorAll(".buttons button:first-child");

detailButtons.forEach(button=>{

button.addEventListener("click",()=>{

window.location.href="activity-details.html";

});

});

// ===============================
// Book Button
// ===============================

const bookButtons = document.querySelectorAll(".book");

bookButtons.forEach(button=>{

button.addEventListener("click",()=>{

window.location.href="booking.html";

});

});

// ===============================
// Card Animation
// ===============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition=".8s";

observer.observe(card);

});

console.log("AdventureX Adventures Loaded");