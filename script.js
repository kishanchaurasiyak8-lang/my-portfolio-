// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal elements when they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Highlight the navigation link for the current section
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Simple rotating role text
const roleElement = document.getElementById('typedRole');
const roles = ['CSE Student', 'Web Development Learner', 'Problem Solver'];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];
  if (deleting) {
    characterIndex--;
    roleElement.textContent = currentRole.slice(0, Math.max(0, characterIndex));
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
  } else {
    const nextRole = roles[roleIndex];
    characterIndex++;
    roleElement.textContent = nextRole.slice(0, characterIndex);
    if (characterIndex >= nextRole.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 48 : 78);
}
setTimeout(typeRole, 1800);

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Prevent placeholder links from jumping to the top.
// Replace any remaining project placeholder URLs when those repositories are ready.
document.querySelectorAll('[data-placeholder-link]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      alert('Add your real profile or project URL here. See README.md for instructions.');
    }
  });
});
