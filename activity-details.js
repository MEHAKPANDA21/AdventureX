// ===========================================
// AdventureX - Activity Details JavaScript
// ===========================================

// Navbar Shadow on Scroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
    } else {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
    }

});

// ===========================================
// Book Button

const bookBtn = document.querySelector(".book-slot");

if(bookBtn){

bookBtn.addEventListener("click", function(){

alert("Redirecting to Booking Page...");

});

}

// ===========================================
// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// ===========================================
// Scroll Reveal Animation

const revealItems = document.querySelectorAll(
".rule, .carry-card, .faq-box, .info div"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

revealItems.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(40px)";
item.style.transition=".8s";

observer.observe(item);

});

// ===========================================
// Page Loaded

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});

console.log("Activity Details Loaded Successfully");