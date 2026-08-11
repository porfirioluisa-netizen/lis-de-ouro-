// ============================
// MENU MOBILE
// ============================

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});


// Fecha o menu ao clicar em um link

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// ============================
// BOTÕES "SAIBA MAIS"
// ============================

const buttons = document.querySelectorAll(".learn-more");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const extraText =
            button.nextElementSibling;

        extraText.classList.toggle("show");

        if (extraText.classList.contains("show")) {
            button.textContent = "Mostrar menos";
        } else {
            button.textContent = "Saiba mais";
        }

    });

});


// ============================
// ANIMAÇÃO AO ENTRAR NA TELA
// ============================

const elements =
    document.querySelectorAll(
        ".timeline-item, .card, .values-grid > div"
    );

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


elements.forEach(element => {

    observer.observe(element);

});


// ============================
// ANIMAÇÃO DO SÍMBOLO
// ============================

const fleur = document.querySelector(".fleur");

let angle = 0;

function animateFleur() {

    angle += 0.3;

    fleur.style.transform =
        `rotate(${Math.sin(angle / 20) * 4}deg)`;

    requestAnimationFrame(animateFleur);

}

animateFleur();


// ============================
// EFEITO NO HEADER AO ROLAR
// ============================

const header =
    document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 6px 25px rgba(0,0,0,0.25)";

    } else {

        header.style.boxShadow =
            "0 4px 15px rgba(0,0,0,0.15)";

    }

});
