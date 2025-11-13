// Main UI interactions and animations
(function(){
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // Header shrink on scroll
  const header = $('.header');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (!header) return;
    if (y > 10) header.classList.add('is-scrolled'); else header.classList.remove('is-scrolled');
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on view
  const candidates = [
    '.hero .inner > *',
    '.section .section-title',
    '.section .card',
    '.grid > *',
    '.kpi > *',
    '.pricing > *',
    '.faq details',
  ];
  const revealTargets = new Set();
  candidates.forEach(sel => $$(sel).forEach(el => revealTargets.add(el)));
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));

  // Smooth scroll for same-page anchors
  $$("a[href^='#']").forEach(a => {
    a.addEventListener('click', (ev) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      ev.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Close mobile drawer when a link is clicked
  const navToggle = $('.nav-toggle');
  $$('.drawer a').forEach(link => link.addEventListener('click', () => {
    if (navToggle && navToggle.checked) navToggle.checked = false;
  }));

  // Button ripple effect
  const addRipple = (e) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const circle = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    circle.className = 'ripple';
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = x + 'px';
    circle.style.top = y + 'px';
    target.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };
  $$('.btn, .nav-links a').forEach(btn => {
    btn.style.position ||= 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', addRipple);
  });

  // Basic contact form validation (non-blocking)
  const form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      const email = form.querySelector('input[type="email"]');
      const name = form.querySelector('input[name="name"]');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        e.preventDefault();
        email.focus();
        email.classList.add('shake');
        setTimeout(()=>email.classList.remove('shake'), 400);
      } else if (name && name.value.trim().length < 2) {
        e.preventDefault();
        name.focus();
        name.classList.add('shake');
        setTimeout(()=>name.classList.remove('shake'), 400);
      }
    });
  }

  // Careers Apply Modal logic
  const applyModal = document.getElementById('apply-modal');
  const applyForm = document.getElementById('apply-form');
  const roleLabel = document.getElementById('apply-role');
  const roleInput = document.getElementById('apply-role-input');
  const closeButtons = $$('.modal-close');
  const applyBtns = $$('.apply-btn');

  const openApply = (role) => {
    if (!applyModal) return;
    if (roleLabel) roleLabel.textContent = role || 'Role';
    if (roleInput) roleInput.value = role || '';
    applyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // focus first field
    const first = applyForm?.querySelector('input[name="name"]');
    if (first) setTimeout(() => first.focus(), 0);
  };
  const closeApply = () => {
    if (!applyModal) return;
    applyModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  applyBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    const role = btn.getAttribute('data-role') || 'Role';
    openApply(role);
  }));

  closeButtons.forEach(btn => btn.addEventListener('click', closeApply));
  if (applyModal) {
    applyModal.addEventListener('click', (e) => {
      if (e.target === applyModal) closeApply();
    });
    document.addEventListener('keydown', (e) => {
      if (applyModal.getAttribute('aria-hidden') === 'false' && e.key === 'Escape') closeApply();
    });
  }

  if (applyForm) {
    // If on apply.html via link, prefill role from query string
    try {
      const params = new URLSearchParams(window.location.search);
      const roleQS = params.get('role');
      if (roleQS && roleLabel && roleInput && !roleInput.value) {
        roleLabel.textContent = roleQS;
        roleInput.value = roleQS;
      }
    } catch {}

    applyForm.addEventListener('submit', (e) => {
      const name = applyForm.querySelector('input[name="name"]');
      const email = applyForm.querySelector('input[type="email"]');
      const experience = applyForm.querySelector('input[name="experience"]');
      const resume = applyForm.querySelector('input[name="resume"]');
      let invalid = false;

      const mark = (el) => { if (!el) return; el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'), 400); };

      if (name && name.value.trim().length < 2) { invalid = true; mark(name); name.focus(); }
      else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { invalid = true; mark(email); email.focus(); }
      else if (experience && !/^\d+(\.\d+)?$/.test(experience.value.trim())) { invalid = true; mark(experience); experience.focus(); }
      else if (resume && (!resume.files || resume.files.length === 0 || resume.files[0].type !== 'application/pdf')) { invalid = true; mark(resume); resume.focus(); }

      if (invalid) { e.preventDefault(); return; }

      // Demo: prevent actual upload; show confirmation
      e.preventDefault();
      const role = roleInput?.value || 'Role';
      alert(`Application submitted for ${role}. Thank you!`);
      applyForm.reset();
      closeApply();
    });
  }

  // Initialize map on Contact page if Leaflet is available
  const mapEl = document.getElementById('map');
  if (mapEl && window.L) {
    const map = L.map(mapEl, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    const locations = [
      { name: 'San Francisco', label: 'SF', coords: [37.7749, -122.4194] },
      { name: 'New York City', label: 'NYC', coords: [40.7128, -74.0060] },
      { name: 'London', label: 'London', coords: [51.5074, -0.1278] },
    ];
    const markers = locations.map(loc =>
      L.marker(loc.coords)
        .addTo(map)
        .bindPopup(loc.name)
        .bindTooltip(loc.label, { permanent: true, direction: 'top', offset: [0, -8], className: 'map-label' })
    );
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds(), { padding: [30, 30] });
  }
})();
