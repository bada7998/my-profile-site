// ===========================
// TYPING ANIMATION
// ===========================

const roles = [
    '풀스택 개발자',
    '웹 개발자',
    'JavaScript 열정가',
    '문제 해결사',
    '오픈소스 기여자'
];

let currentRoleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingSpeed = 50;
const deletingSpeed = 30;
const delayBetweenRoles = 2000;

function typeRole() {
    const typingText = document.getElementById('typing-text');
    const currentRole = roles[currentRoleIndex];

    if (isDeleting) {
        // Deleting characters
        if (currentCharIndex > 0) {
            currentCharIndex--;
            typingText.textContent = currentRole.substring(0, currentCharIndex);
            setTimeout(typeRole, deletingSpeed);
        } else {
            // Move to next role
            isDeleting = false;
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
            setTimeout(typeRole, 500);
        }
    } else {
        // Adding characters
        if (currentCharIndex < currentRole.length) {
            currentCharIndex++;
            typingText.textContent = currentRole.substring(0, currentCharIndex);
            setTimeout(typeRole, typingSpeed);
        } else {
            // Pause before deleting
            isDeleting = true;
            setTimeout(typeRole, delayBetweenRoles);
        }
    }
}

// Start typing animation on page load
document.addEventListener('DOMContentLoaded', typeRole);

// ===========================
// SCROLL ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation delay staggering for multiple elements
            const fadeInElements = entry.target.querySelectorAll('.fade-in');
            fadeInElements.forEach((el, index) => {
                el.style.animationDelay = `${index * 0.1}s`;
            });
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => observer.observe(section));
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-violet-400', 'font-semibold');
        link.classList.add('text-gray-300');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.remove('text-gray-300');
            link.classList.add('text-violet-400', 'font-semibold');
        }
    });
}

// ===========================
// MOBILE MENU TOGGLE
// ===========================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
    });
});

// ===========================
// SMOOTH SCROLL (Enhanced)
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const offsetTop = targetElement.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// PAGE LOAD ANIMATION
// ===========================

// Fade in main content on page load
window.addEventListener('load', function() {
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
});

// ===========================
// PARALLAX EFFECT (Optional Enhancement)
// ===========================

// Subtle parallax effect on hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero-gradient');
    const scrollPosition = window.scrollY;

    if (hero && scrollPosition < hero.offsetHeight) {
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});
