// Scroll restoration, efek ketik, pre-loader + AOS, dan toggle navbar mobile.

function initScrollReset() {
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
}

function initTyping() {
    const typingText = document.getElementById("typing-text");
    const words = ["Faiz.", "AI Enthusiast.", "Exploring Tech Enterprise."];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typingText) return;

        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 80 : 150;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex++;
            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    setTimeout(typeEffect, 1200);
}

function initLoader() {
    const loader = document.getElementById('loader');

    // Menunggu seluruh elemen web dimuat terlebih dahulu
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.transform = 'translateY(-100%)';

            AOS.init({
                duration: 1000,
                once: false,
                mirror: true,
                offset: 100
            });
        }, 2000);
    });
}

function initNavbar() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainHeader = document.getElementById('main-header');

    menuToggle.addEventListener('click', () => {
        mainHeader.classList.toggle('open');
    });

    const navLinks = document.querySelectorAll('#nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainHeader.classList.remove('open');
        });
    });
}
