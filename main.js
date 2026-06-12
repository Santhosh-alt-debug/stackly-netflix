/* ── Stackly OTT — main.js ── */

/* ── SPLASH ── */
(function initSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  const nav = performance.getEntriesByType('navigation')[0];
  if (nav && nav.type === 'back_forward') { splash.style.display = 'none'; return; }
  setTimeout(() => { splash.classList.add('hide'); setTimeout(() => splash.remove(), 600); }, 1900);
})();

/* ── LOGO CLICK ── */
(function initLogoClick() {
  document.querySelectorAll('[data-logo-click]').forEach(el => {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      const old = document.getElementById('splash');
      if (old) old.remove();
      const s = document.createElement('div');
      s.id = 'splash';
      s.innerHTML = `<div class="splash-logo-wrap"><div class="splash-ring"></div><div style="font-family:var(--font-hero);font-size:2rem;letter-spacing:0.1em">STACK<span style="color:var(--red)">LY</span></div></div><div class="splash-title" style="font-size:1.2rem;margin-top:16px">STACK<span>LY</span></div><div class="splash-bar-wrap"><div class="splash-bar"></div></div><div class="splash-sub">OTT PLATFORM</div>`;
      document.body.appendChild(s);
      setTimeout(() => { window.location.href = 'index.html'; }, 1600);
    });
  });
})();

/* ── NAVBAR ── */
(function initNavbar() {
  const nb = document.getElementById('navbar');
  if (!nb) return;
  const update = () => nb.classList.toggle('solid', window.scrollY > 60);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

/* ── MOBILE MENU ── */
(function initMobileMenu() {
  const hb = document.getElementById('hamburger');
  const mm = document.getElementById('mobile-menu');
  if (!hb || !mm) return;
  hb.addEventListener('click', () => { hb.classList.toggle('open'); mm.classList.toggle('open'); });
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { hb.classList.remove('open'); mm.classList.remove('open'); }));
})();

/* ── ACTIVE NAV ── */
(function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

/* ── POPUP ── */
function showPopup(icon, title, desc) {
  const o = document.getElementById('popup-overlay');
  if (!o) return;
  o.querySelector('.popup-icon').textContent = icon;
  o.querySelector('.popup-title').textContent = title;
  o.querySelector('.popup-desc').textContent = desc;
  o.classList.add('show');
}
function closePopup() { const o = document.getElementById('popup-overlay'); if (o) o.classList.remove('show'); }
window.closePopup = closePopup;
document.addEventListener('click', e => { if (e.target.id === 'popup-overlay') closePopup(); });

/* ── TOAST ── */
function showToast(icon, msg) {
  let t = document.getElementById('g-toast');
  if (!t) { t = document.createElement('div'); t.id = 'g-toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ── EMAIL VALIDATOR ── */
function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

/* ── ALPHA NAME FIELDS ── */
document.querySelectorAll('input[data-alpha-only]').forEach(inp => {
  inp.addEventListener('keypress', e => {
    if (!/[a-zA-Z\s]/.test(e.key)) {
      e.preventDefault();
      showPopup('🚫', 'Letters Only', 'Name fields accept letters only — no numbers or special characters.');
    }
  });
});

/* ── REMEMBER ME ── */
(function() {
  const cb = document.getElementById('remember-me');
  if (!cb) return;
  cb.addEventListener('change', function() {
    if (this.checked) showPopup('🔐', 'Remember Me Enabled', 'Your session will be saved on this device for 30 days.');
  });
})();

/* ── ROLE SELECTOR ── */
(function() {
  const btns = document.querySelectorAll('.role-btn');
  btns.forEach(btn => btn.addEventListener('click', function() {
    btns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  }));
})();

/* ── LOGIN ── */
(function() {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email    = form.querySelector('#login-email')?.value.trim();
    const password = form.querySelector('#login-password')?.value.trim();
    const role     = document.querySelector('.role-btn.active')?.dataset.role || 'user';
    const remember = form.querySelector('#remember-me');
    if (!email)                       { showPopup('📧','Email Required','Please enter your email address.'); return; }
    if (!isValidEmail(email))         { showPopup('📧','Invalid Email','Please enter a valid email (e.g. name@example.com).'); return; }
    if (!password||password.length<6) { showPopup('🔒','Invalid Password','Password must be at least 6 characters.'); return; }
    if (!remember||!remember.checked) { showPopup('🔐','Remember Me Required','Please check "Remember Me" to proceed.'); return; }
    sessionStorage.setItem('stackly_ott_user', JSON.stringify({ email, role, name: email.split('@')[0] }));
    showToast('✅','Login successful! Redirecting...');
    setTimeout(() => {
      window.location.href = role === 'admin' ? 'dashboard-admin.html' : 'dashboard-user.html';
    }, 1200);
  });
})();

/* ── SIGNUP ── */
(function() {
  const form = document.getElementById('signup-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name     = form.querySelector('#signup-name')?.value.trim();
    const email    = form.querySelector('#signup-email')?.value.trim();
    const password = form.querySelector('#signup-password')?.value.trim();
    const confirm  = form.querySelector('#signup-confirm')?.value.trim();
    const terms    = form.querySelector('#terms-check');
    if (!name||name.length<2)         { showPopup('👤','Name Required','Please enter your full name.'); return; }
    if (name.length>16)               { showPopup('👤','Name Too Long','Name must be 16 characters or less.'); return; }
    if (!isValidEmail(email))         { showPopup('📧','Invalid Email','Please enter a valid email address.'); return; }
    if (!password||password.length<6) { showPopup('🔒','Weak Password','Password must be at least 6 characters.'); return; }
    if (password!==confirm)           { showPopup('🔒','Passwords Mismatch','Both password fields must match.'); return; }
    if (!terms||!terms.checked)       { showPopup('📋','Terms Required','Please accept our Terms & Privacy Policy.'); return; }
    showToast('✅','Account created! Please log in.');
    setTimeout(() => { window.location.href = 'login.html'; }, 1400);
  });
})();

/* ── PASSWORD TOGGLE ── */
document.querySelectorAll('[data-pw-toggle]').forEach(btn => {
  btn.addEventListener('click', function() {
    const inp = this.closest('.pw-wrap')?.querySelector('input');
    if (!inp) return;
    inp.type = inp.type === 'password' ? 'text' : 'password';
    this.textContent = inp.type === 'password' ? '👁️' : '🙈';
  });
});

/* ── COUNTERS ── */
function animateCount(el) {
  const target = parseInt(el.dataset.count), suffix = el.dataset.suffix || '';
  let n = 0; const step = Math.ceil(target / 60);
  const t = setInterval(() => { n = Math.min(n + step, target); el.textContent = n.toLocaleString() + suffix; if (n >= target) clearInterval(t); }, 25);
}
(function() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); } }), { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
})();

/* ── FADE UP ── */
(function() {
  const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
})();

/* ── 404 STUBS ── */
document.querySelectorAll('[data-404]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); window.location.href = '404.html'; }));

/* ── LOGOUT ── */
document.querySelectorAll('[data-logout]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); sessionStorage.removeItem('stackly_ott_user'); window.location.href = 'login.html'; }));

/* ── DASHBOARD SESSION ── */
(function() {
  const u = JSON.parse(sessionStorage.getItem('stackly_ott_user') || '{}');
  if (!u.name) return;
  const n = u.name.charAt(0).toUpperCase() + u.name.slice(1);
  ['dash-welcome-name','dash-username'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = n; });
  const av = document.getElementById('dash-avatar'); if (av) av.textContent = u.name.charAt(0).toUpperCase();
})();

/* ── HORIZONTAL SCROLL ARROWS ── */
document.querySelectorAll('.scroll-row-wrap').forEach(wrap => {
  const row = wrap.querySelector('.scroll-row');
  const prev = wrap.querySelector('.scroll-prev');
  const next = wrap.querySelector('.scroll-next');
  if (!row) return;
  if (prev) prev.addEventListener('click', () => row.scrollBy({ left: -600, behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => row.scrollBy({ left: 600, behavior: 'smooth' }));
});
