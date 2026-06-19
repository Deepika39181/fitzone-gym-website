import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Config

const firebaseConfig = {
  apiKey: "AIzaSyAo3c6qTE8ndZpVsyiodClgN7-DopXR-1U",
  authDomain: "campus-chat-app-2026.firebaseapp.com",
  databaseURL: "https://campus-chat-app-2026-default-rtdb.firebaseio.com",
  projectId: "campus-chat-app-2026",
  storageBucket: "campus-chat-app-2026.firebasestorage.app",
  messagingSenderId: "760720309684",
  appId: "1:760720309684:web:318cd2055e0930d199c6e1",
  measurementId: "G-2F6JQNSV0F"
};


// Firebase Initialize

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// =========================
// MOBILE MENU TOGGLE
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn?.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

        menuBtn.setAttribute(
            "aria-label",
            "Close Navigation Menu"
        );

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

        menuBtn.setAttribute(
            "aria-label",
            "Open Navigation Menu"
        );
    }

});

// =========================
// CLOSE MENU AFTER CLICK
// =========================

document.querySelectorAll(".navbar a")
.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

// =========================
// HEADER SHADOW
// =========================

const header =
document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.25)";

    }else{

        header.style.boxShadow = "none";

    }

});

// =========================
// SMOOTH SCROLL
// =========================
document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth",
                block:"start"
            });

        }

    });

});

// =========================
// SCROLL ANIMATION
// =========================

const observer =
new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.15
}

);

const animatedElements =
document.querySelectorAll(

".service-card,\
.program-card,\
.price-card,\
.testimonial-card,\
.stat-box,\
.gallery-item"

);

animatedElements.forEach(el => {

el.classList.add("hidden");

observer.observe(el);

});



// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn =
document.createElement("button");

topBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){

topBtn.style.display = "flex";

}else{

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// =========================
// ACTIVE NAV LINK
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop =
section.offsetTop - 150;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(
link.getAttribute("href")
=== `#${current}`
){

link.classList.add("active");

}

});

});

// =========================
// CONTACT FORM
// =========================


const contactForm = document.getElementById("contactForm");

contactForm?.addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        await addDoc(collection(db, "contacts"), {

            name: document.getElementById("name").value,

            email: document.getElementById("email").value,

            subject: document.getElementById("subject").value,

            phone: document.getElementById("phone").value,

            message: document.getElementById("message").value,

            createdAt: new Date()

        });

        alert("Message Sent Successfully!");

        contactForm.reset();

    } catch (error) {

        console.error(error);

        alert("Error sending message");

    }

});