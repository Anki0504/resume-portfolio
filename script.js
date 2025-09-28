// Basic interactivity: nav toggle, fill skill bars, contact form (mailto)
document.addEventListener('DOMContentLoaded', function() {
  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Nav toggle (mobile)
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // Animate skill bars when visible using IntersectionObserver
  const bars = document.querySelectorAll('.skill-bar');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const percent = bar.getAttribute('data-percent') || '70';
        bar.querySelector('.skill-bar-fill').style.width = percent + '%';
        obs.unobserve(bar);
      }
    });
  }, {threshold: 0.4});
  bars.forEach(b => obs.observe(b));

  // Contact form: open default mail client with filled subject/body
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const subject = encodeURIComponent('Contact from Portfolio — ' + name);
      const body = encodeURIComponent(message + '\n\nContact: ' + email);
      window.location.href = `mailto:ankitha.g@cmr.edu.in?subject=${subject}&body=${body}`;
    });
  }
});
