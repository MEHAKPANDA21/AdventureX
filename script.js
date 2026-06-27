// ===============================
// AdventureX JavaScript
// ===============================

// DARK / LIGHT MODE

const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {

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

// ===============================
// NAVBAR SHADOW ON SCROLL
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 50){

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.12)";
    }

    else{

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
    }

});

// ===============================
// SMOOTH SCROLL
// ===============================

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

// ===============================
// ANIMATED COUNTERS
// ===============================

const counters = document.querySelectorAll(".stat-box h2");

counters.forEach(counter=>{

    const updateCounter = ()=>{

        const target = counter.innerText.replace(/\D/g,'');

        let count = +counter.getAttribute("data-count") || 0;

        const speed = target/100;

        if(count < target){

            count += Math.ceil(speed);

            counter.setAttribute("data-count",count);

            if(counter.innerText.includes("+")){

                counter.innerText = count + "+";

            }

            else if(counter.innerText.includes("%")){

                counter.innerText = count + "%";

            }

            else{

                counter.innerText = count;

            }

            setTimeout(updateCounter,20);

        }

    }

    updateCounter();

});

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons = document.querySelectorAll("button");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle = document.createElement("span");

const x = e.clientX - this.offsetLeft;

const y = e.clientY - this.offsetTop;

circle.style.left = x + "px";

circle.style.top = y + "px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

// ===============================
// PAGE LOADED
// ===============================

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

console.log("AdventureX Loaded Successfully");

// Existing JavaScript code...

// Your existing code ends here


// ===============================
// Navigation Buttons
// ===============================

// यह कोड .primary-btn और .book-btn दोनों क्लास वाले बटन्स को टारगेट करेगा
const bookingButtons = document.querySelectorAll(".primary-btn, .book-btn");

bookingButtons.forEach(button => {
    button.addEventListener("click", () => {
        window.location.href = "booking.html";
    });
});

document.querySelector(".secondary-btn")?.addEventListener("click", () => {
    window.location.href = "adventures.html";
});