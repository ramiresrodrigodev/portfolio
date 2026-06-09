document.addEventListener('DOMContentLoaded', () => {

  // ===== CURSOR =====
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
  });

  function animateFollower() {
    fx += (mx - fx - 16) * 0.12;
    fy += (my - fy - 16) * 0.12;
    follower.style.transform = `translate(${fx}px, ${fy}px)`;
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform += ' scale(1.8)';
      follower.style.opacity = '0.5';
    });
    el.addEventListener('mouseleave', () => {
      follower.style.opacity = '1';
    });
  });

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // ===== MOBILE MENU =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ===== ACTIVE NAV ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allNavLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => sectionObserver.observe(s));

  // ===== TYPEWRITER =====
  const roles = ['Java Back End Developer', 'Spring Boot Enthusiast', 'API Builder', 'Clean Code Advocate'];
  let roleIndex = 0, charIndex = 0, deleting = false;
  const roleEl = document.getElementById('roleText');

  function typeRole() {
    const current = roles[roleIndex];
    if (!deleting) {
      roleEl.textContent = current.slice(0, ++charIndex);
      if (charIndex === current.length) { deleting = true; setTimeout(typeRole, 2000); return; }
    } else {
      roleEl.textContent = current.slice(0, --charIndex);
      if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
    }
    setTimeout(typeRole, deleting ? 45 : 90);
  }
  typeRole();

  // ===== REVEAL ON SCROLL =====
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ===== SKILL BARS =====
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.skill-bar');
        if (bar) bar.style.width = bar.dataset.level + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    ['contactName', 'contactEmail', 'contactMessage'].forEach(id => {
      const field = document.getElementById(id);
      const group = field.closest('.form-group');
      const isEmpty = !field.value.trim();
      const isInvalidEmail = id === 'contactEmail' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);

      if (isEmpty || isInvalidEmail) {
        field.classList.add('invalid');
        group.classList.add('has-error');
        valid = false;
      } else {
        field.classList.remove('invalid');
        group.classList.remove('has-error');
      }
    });

    if (!valid) return;

    toast.classList.add('show');
    form.reset();
    document.querySelectorAll('.form-group').forEach(g => {
      g.classList.remove('has-error');
      g.querySelectorAll('input, textarea').forEach(f => f.classList.remove('invalid'));
    });
    setTimeout(() => toast.classList.remove('show'), 4000);
  });

  // Live validation
  ['contactName', 'contactEmail', 'contactMessage'].forEach(id => {
    const field = document.getElementById(id);
    field.addEventListener('input', () => {
      if (field.value.trim()) {
        field.classList.remove('invalid');
        field.closest('.form-group').classList.remove('has-error');
      }
    });
  });

  // ===== SCROLL TO TOP =====
  const scrollTopBtn = document.getElementById('scrollTop');
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});
