const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault(); 
    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields before submitting!");
    } else {
        alert("Form submitted successfully!");
        form.reset(); 
    }
});

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", function() {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
});

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
    });
});

window.addEventListener("resize", function() {
    if (window.innerWidth > 768) {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
    }
});
