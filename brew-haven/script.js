// ==============================
// BREW HAVEN COFFEE
// script.js
// ==============================

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
}

// ==============================
// Dark Mode
// ==============================

const darkBtn = document.getElementById("darkMode");

if (darkBtn) {

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            darkBtn.classList.remove("fa-moon");
            darkBtn.classList.add("fa-sun");

        } else {

            darkBtn.classList.remove("fa-sun");
            darkBtn.classList.add("fa-moon");

        }

    });

}

// ==============================
// Scroll To Top
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==============================
// Sticky Header Shadow
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});

// ==============================
// Smooth Scrolling
// ==============================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", e => {

        e.preventDefault();

        const section = document.querySelector(

            link.getAttribute("href")

        );

        section.scrollIntoView({

            behavior: "smooth"

        });

        nav.classList.remove("show");

    });

});

// ==============================
// Active Navigation
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        const height = section.clientHeight;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==============================
// Fade In Animation
// ==============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(

".about, .menu, .gallery, .contact, .features, .testimonials"

).forEach(section => {

    observer.observe(section);

});

// ==============================
// Contact Form Validation
// ==============================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {

        if(input.value.trim() === ""){

            input.style.border = "2px solid red";

            valid = false;

        }

        else{

            input.style.border = "1px solid #ccc";

        }

    });

    if(valid){

        alert("Thank you! Your message has been sent.");

        form.reset();

    }

});

// ==============================
// Gallery Click Effect
// ==============================

document.querySelectorAll(".gallery img")

.forEach(image=>{

image.addEventListener("click",()=>{

image.classList.toggle("zoom");

});

});

// ==============================
// Testimonials Auto Slider
// ==============================

const testimonials=document.querySelectorAll(".testimonial");

let index=0;

function showTestimonials(){

testimonials.forEach(item=>{

item.style.display="none";

});

testimonials[index].style.display="block";

index++;

if(index===testimonials.length){

index=0;

}

}

showTestimonials();

setInterval(showTestimonials,5000);

// ==============================
// Typing Hero Effect
// ==============================

const title=document.querySelector(".hero h1");

const text="Fresh Coffee Every Morning";

let i=0;

title.textContent="";

function typing(){

if(i<text.length){

title.textContent+=text.charAt(i);

i++;

setTimeout(typing,80);

}

}

typing();

// ==============================
// Image Hover Animation
// ==============================

document.querySelectorAll(".card img")

.forEach(img=>{

img.addEventListener("mouseover",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseout",()=>{

img.style.transform="scale(1)";

});

});

// ==============================
// Footer Year
// ==============================

const footer=document.querySelector("footer p:last-child");

footer.innerHTML="© "+new Date().getFullYear()+" Brew Haven Coffee. All Rights Reserved.";

// ==============================
// Console Message
// ==============================

console.log("Brew Haven Coffee Website Loaded Successfully!");