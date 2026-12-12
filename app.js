(function () {
  // 1. Real-Progress Monochrome MEL BEAUTY Loader (no artificial delay)
  var loader = document.getElementById('melLoader');
  var bar = document.getElementById('melProgressBar');
  var target = 0.12;
  var current = 0;

  function setTarget(v) {
    if (v > target) target = Math.min(v, 1);
  }

  if (document.readyState === 'interactive') setTarget(0.55);
  if (document.readyState === 'complete') setTarget(1);

  document.addEventListener('DOMContentLoaded', function () { setTarget(0.55); }, { once: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { setTarget(0.85); });
  }
  window.addEventListener('load', function () { setTarget(1); }, { once: true });
  setTimeout(function () { setTarget(1); }, 1800);

  function tick() {
    current += (target - current) * 0.14;
    if (target >= 1 && 1 - current < 0.008) current = 1;
    if (bar) bar.style.transform = 'scaleX(' + current.toFixed(4) + ')';
    if (current >= 1) {
      setTimeout(function () {
        if (loader) loader.classList.add('is-hidden');
      }, 140);
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // 2. Header Scroll State & Mobile Drawer
  var header = document.getElementById('siteHeader');
  var menuTrigger = document.getElementById('menuTrigger');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var drawerClose = document.getElementById('drawerClose');

  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  function toggleDrawer(open) {
    if (!mobileDrawer || !menuTrigger) return;
    mobileDrawer.hidden = !open;
    menuTrigger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuTrigger) menuTrigger.addEventListener('click', function () { toggleDrawer(true); });
  if (drawerClose) drawerClose.addEventListener('click', function () { toggleDrawer(false); });
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { toggleDrawer(false); });
    });
  }

  // 3. Interactive Multi-Service Ritual Builder -> WhatsApp +351 913 328 833
  var selected = new Set(['Brows & Brow Lamination']);
  var serviceButtons = document.querySelectorAll('.service-item[data-service]');
  var selectedList = document.getElementById('selectedList');
  var clientName = document.getElementById('clientName');
  var clientPeriod = document.getElementById('clientPeriod');
  var waBtn = document.getElementById('whatsappBookingBtn');

  function updateConcierge() {
    if (!selectedList || !waBtn) return;
    var items = Array.from(selected);
    if (items.length === 0) {
      selectedList.innerHTML = '<li><span style="opacity:0.6">Seleccione pelo menos um tratamento</span></li>';
    } else {
      selectedList.innerHTML = items
        .map(function (name) {
          return '<li><span>' + name + '</span><span style="color:#C8B69E">&#10022;</span></li>';
        })
        .join('');
    }
    var nome = clientName && clientName.value.trim() ? clientName.value.trim() : '';
    var periodo = clientPeriod ? clientPeriod.value : 'Manhã';
    var lines = [
      'Olá Melissa! Gostaria de agendar no MEL BEAUTY (Póvoa de Lanhoso).',
      nome ? 'Nome: ' + nome : null,
      items.length ? 'Tratamentos: ' + items.join(', ') : 'Tratamento: Aconselhamento personalizado',
      'Período preferido: ' + periodo
    ].filter(Boolean);
    waBtn.href = 'https://wa.me/351913328833?text=' + encodeURIComponent(lines.join('\n'));
  }

  serviceButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var svc = btn.getAttribute('data-service');
      if (!svc) return;
      if (selected.has(svc)) {
        selected.delete(svc);
        btn.classList.remove('is-selected');
        btn.querySelector('.service-toggle').textContent = '+';
      } else {
        selected.add(svc);
        btn.classList.add('is-selected');
        btn.querySelector('.service-toggle').innerHTML = '&#10003;';
      }
      updateConcierge();
    });
  });

  if (clientName) clientName.addEventListener('input', updateConcierge);
  if (clientPeriod) clientPeriod.addEventListener('change', updateConcierge);
  updateConcierge();

  // 4. Reveal on Scroll
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  var yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
