// main.js

// Toggle nav móvil
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

// Animaciones al hacer scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

document.querySelectorAll('.fade-in, .fade-up, .reveal').forEach(el => observer.observe(el));

// Año dinámico en footer
document.getElementById('year').textContent = new Date().getFullYear();

// Validación básica del formulario
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const telefono = form.telefono.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !telefono || !mensaje) {
      alert('Por favor completá todos los campos.');
      return;
    }
    // Aquí podrías enviar los datos con fetch() a tu backend
    alert('Gracias por tu consulta, te responderemos pronto.');
    form.reset();
  });
}

// Acordeón FAQ
document.querySelectorAll('.accordion-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('open');
  });
});
// Marcar ítem activo en la barra de navegación
const navLinks = document.querySelectorAll('.nav-list a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    // Quitar la clase active de todos
    navLinks.forEach(l => l.classList.remove('active'));
    // Agregarla al link clicado
    link.classList.add('active');
  });
});
