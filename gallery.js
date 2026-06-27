// ===========================================
// AdventureX Gallery JavaScript
// ===========================================

// Navbar Shadow

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});

// ===========================================
// Gallery Image Hover Effect

const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.style.transform = "translateY(-10px)";

    });

    item.addEventListener("mouseleave", () => {

        item.style.transform = "translateY(0px)";

    });

});

// ===========================================
// Image Click Preview

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const image = item.querySelector("img");

        const popup = window.open("");

        popup.document.write(`
            <html>
            <head>
                <title>AdventureX Gallery</title>
                <style>
                    body{
                        margin:0;
                        background:#000;
                        display:flex;
                        justify-content:center;
                        align-items:center;
                        height:100vh;
                    }

                    img{
                        max-width:90%;
                        max-height:90%;
                        border-radius:15px;
                    }
                </style>
            </head>

            <body>

                <img src="${image.src}">

            </body>

            </html>
        `);

    });

});

// ===========================================
// Scroll Reveal

const revealItems = document.querySelectorAll(".gallery-item,.memories");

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

console.log("AdventureX Gallery Loaded Successfully");