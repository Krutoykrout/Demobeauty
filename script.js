const burger = document.querySelector('.burger');
const navLinks = document.querySelectorAll('.nav a');
const year = document.querySelector('#year');

if (year) year.textContent = new Date().getFullYear();

burger?.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('nav-open');
  burger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    burger?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));


document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    img.closest('figure')?.classList.add('is-image-missing');
  });
});
