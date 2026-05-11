// Smooth scrolling navigation with active highlight and mobile menu

// Mobile hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active navigation highlight on scroll
const sections = document.querySelectorAll('#home, #about, #project, #contact');
const navLinks = document.querySelectorAll('.nav-menu a');
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const offset = nav.offsetHeight + 20;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - offset;
        if (scrollPosition >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    // Make sure the last section is active when near the bottom of the page.
    if (window.innerHeight + scrollPosition >= document.documentElement.scrollHeight - 5) {
        current = 'contact';
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});