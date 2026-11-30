// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Contact form: client-side validation, then hand off to the visitor's email app.
// For direct submissions, connect this form to a backend or a form service.
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const fields = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  subject: document.getElementById('subject'),
  message: document.getElementById('message')
};
const errors = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  subject: document.getElementById('subjectError'),
  message: document.getElementById('messageError')
};

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function validateField(key) {
  const value = fields[key].value.trim();
  let message = '';
  if (!value) message = 'This field is required.';
  else if (key === 'name' && value.length < 2) message = 'Please enter at least 2 characters.';
  else if (key === 'email' && !validateEmail(value)) message = 'Please enter a valid email address.';
  else if (key === 'subject' && value.length < 3) message = 'Please enter a slightly longer subject.';
  else if (key === 'message' && value.length < 10) message = 'Please enter at least 10 characters.';
  errors[key].textContent = message;
  fields[key].classList.toggle('invalid', Boolean(message));
  fields[key].setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

Object.keys(fields).forEach(key => {
  fields[key].addEventListener('blur', () => validateField(key));
  fields[key].addEventListener('input', () => {
    if (fields[key].classList.contains('invalid')) validateField(key);
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const valid = Object.keys(fields).map(validateField).every(Boolean);
  if (!valid) {
    status.textContent = 'Please correct the highlighted fields and try again.';
    status.style.color = '#ff9eaa';
    form.querySelector('.invalid')?.focus();
    return;
  }

  const recipient = 'lakshna1166@gmail.com'; // Change this to your preferred contact email.
  const subject = encodeURIComponent(fields.subject.value.trim());
  const body = encodeURIComponent(
    `Hi Lakshna,\n\n${fields.message.value.trim()}\n\nFrom: ${fields.name.value.trim()}\nReply email: ${fields.email.value.trim()}`
  );
  status.textContent = 'Your email app should open with the message ready to send.';
  status.style.color = '#9bf3d0';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
