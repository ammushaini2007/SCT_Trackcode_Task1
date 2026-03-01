const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-links a");

// Toggle menu
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Active link on scroll
window.addEventListener("scroll", () => {
    let fromTop = window.scrollY + 120;

    links.forEach(link => {
        let section = document.querySelector(link.getAttribute("href"));
        if (
            section.offsetTop <= fromTop &&
            section.offsetTop + section.offsetHeight > fromTop
        ) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});