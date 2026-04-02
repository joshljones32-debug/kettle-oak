const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
 
// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
 
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
 
  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}
 
// ===== SLIDESHOW =====
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.slide-dots');
 
if (slides.length > 0) {
  let current = 0;
 
  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });
 
  function goTo(index) {
    slides[current].classList.remove('active');
    document.querySelectorAll('.dot')[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    document.querySelectorAll('.dot')[current].classList.add('active');
  }
 
  document.querySelector('.prev')?.addEventListener('click', () => goTo(current - 1));
  document.querySelector('.next')?.addEventListener('click', () => goTo(current + 1));
 
  // Auto advance every 4 seconds
  setInterval(() => goTo(current + 1), 4000);
}
 
// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
 
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
 
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
 
    if (!name || !email || !message) {
      alert('Please fill in your name, email, and message.');
      return;
    }
 
    // Show success message
    successMsg.style.display = 'block';
    form.reset();
 
    setTimeout(() => {
      successMsg.style.display = 'none';
    }, 5000);
  });
}