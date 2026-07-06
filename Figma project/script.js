document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => item.classList.remove("active"));

            this.classList.add("active");

        });

    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

    const cards = document.querySelectorAll(
        ".service-card, .destination-card, .feature-item, .testimonial-card, .counter-box"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "all .7s ease";

        observer.observe(card);

    });

    const counters = document.querySelectorAll(".counter-box h3");

    const animateCounter = (counter) => {

        const text = counter.innerText;
        const number = parseInt(text.replace(/\D/g, ""));
        const suffix = text.replace(/[0-9]/g, "");

        let count = 0;
        const speed = Math.max(20, Math.floor(2000 / number));

        const update = () => {

            if (count < number) {

                count++;
                counter.innerText = count + suffix;

                setTimeout(update, speed);

            } else {

                counter.innerText = text;

            }

        };

        update();

    };

    const counterObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

});