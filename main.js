// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');

document.documentElement.classList.add('js');

function closeMenu() {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
}

menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
    }
});

// Highlight the current section in the navigation.
const sections = document.querySelectorAll('#about, #work, #contact');

function updateActiveLink() {
    let currentSection = 'about';
    const offset = window.innerHeight * 0.35;

    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= offset) {
            currentSection = section.id;
        }
    });

    // The contact section may be shorter than the viewport.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        currentSection = 'contact';
    }

    navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentSection}`;
        link.classList.toggle('active', isActive);

        if (isActive) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('resize', updateActiveLink);
updateActiveLink();

// Keep the footer year up to date.
document.querySelector('#year').textContent = new Date().getFullYear();
