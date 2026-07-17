/*=================================================
                NOVA EV SHOWROOM
                SCRIPT.JS - PART 1
=================================================*/

/*==========================
        LOADER
==========================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("loader-hide");

        }, 2500);

    }

});


/*==========================
        MOBILE MENU
==========================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}


/*==========================
      NAVBAR SCROLL
==========================*/

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/*==========================
      SMOOTH SCROLL
==========================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*==========================
      BUTTON GLOW
==========================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.boxShadow = "0 0 25px rgba(0,245,255,.8)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.boxShadow = "none";

    });

});


/*==========================
      PAGE FADE
==========================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});
/*=================================================
                NOVA EV SHOWROOM
                SCRIPT.JS - PART 2
=================================================*/


/*==========================
        WISHLIST
==========================*/

const wishlistButtons = document.querySelectorAll(".wishlist");

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
            icon.style.color = "#ff3b30";

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
            icon.style.color = "";

        }

    });

});


/*==========================
        FILTER BUTTONS
==========================*/

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

    });

});


/*==========================
        3D CAR EFFECT
==========================*/

const carCards = document.querySelectorAll(".car-card");

carCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x - rect.width / 2) / 20;
        const rotateX = -(y - rect.height / 2) / 20;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-12px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

    });

});


/*==========================
      SCROLL REVEAL
==========================*/

const revealItems = document.querySelectorAll(
".feature-card, .car-card, .service-card, .team-card, .contact-box"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: 0.2

    });

    revealItems.forEach((item) => {

        item.style.opacity = "0";
        item.style.transform = "translateY(60px)";
        item.style.transition = "0.8s ease";

        observer.observe(item);

    });

}


/*==========================
        MOUSE GLOW
==========================*/

const glow = document.querySelector(".mouse-glow");

if (glow) {

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

}