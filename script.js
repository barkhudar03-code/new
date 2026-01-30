document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Hero Word Animation
    const words = [
        "Bright",
        "Successful",
        "Creative",
        "Smart",
        "Confident",
        "Powerful"
    ];

    let index = 0;
    const word = document.getElementById("changing-word");

    if (word) {
        setInterval(() => {
            word.classList.remove("show");
            word.classList.add("hide");

            setTimeout(() => {
                index = (index + 1) % words.length;
                word.textContent = words[index];

                word.classList.remove("hide");
                word.classList.add("show");
            }, 700);
        }, 3000);
    }

    // scroll Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Stats Counter Animation
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-info h3');
    let started = false;

    if (statsSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !started) {
                statNumbers.forEach(num => startCount(num));
                started = true;
            }
        });

        statsObserver.observe(statsSection);
    }

    function startCount(el) {
        const target = parseInt(el.innerText);
        const duration = 2000; // 2 seconds
        const step = 20; // Update every 20ms
        const increment = target / (duration / step);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.innerText = target; // Ensure exact final number
                clearInterval(timer);
            } else {
                el.innerText = Math.ceil(current);
            }
        }, step);
    }
});
