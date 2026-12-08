
// 1. MENU NAVIGASI RESPONSIF

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});


// 2. DARK MODE DAN LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "☾";
        localStorage.setItem("theme", "light");
    }
});

// Mengingat tema yang dipilih
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
}


// 3. TEKS PROFESI BERGANTI OTOMATIS

const roles = [
    "IT Student",
    "MC & Moderator",
    "Creative Learner",
    "Entrepreneurship Enthusiast"
];

let roleIndex = 0;

const typing = document.getElementById("typing");

setInterval(function() {
    roleIndex++;

    if (roleIndex >= roles.length) {
        roleIndex = 0;
    }

    typing.textContent = roles[roleIndex];

}, 2500);


// 4. FILTER PORTFOLIO

const filterButtons = document.querySelectorAll(".filter");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.filter;

        portfolioCards.forEach(card => {

            if (category === "all" ||
                card.dataset.category === category) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});


// 5. FORM CONTACT

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Pesan dari " + name);

    const body = encodeURIComponent(
        "Nama: " + name +
        "\nEmail: " + email +
        "\nPesan: " + message
    );

    window.location.href =
        "mailto:emailkamu@example.com?subject=" +
        subject + "&body=" + body;

});


// 6. BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 7. TAHUN OTOMATIS

document.getElementById("year").textContent =
    new Date().getFullYear();
