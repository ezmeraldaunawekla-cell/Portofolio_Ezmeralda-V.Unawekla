// ===== Efek mengetik =====
const roles = [
  'Mahasiswa S1 Informatika',
  'Pengembang Web & Mobile',
  'Pecinta Pemrograman & Basis Data',
  'Desainer Kreatif dengan Canva'
];
const typedEl = document.getElementById('typed');
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typedEl.textContent = word.substring(0, c);
  if (!deleting && c < word.length) { c++; return setTimeout(type, 80); }
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1600); }
  if (deleting && c > 0) { c--; return setTimeout(type, 40); }
  deleting = false;
  r = (r + 1) % roles.length;
  setTimeout(type, 300);
}
type();

// ===== Mode gelap / terang =====
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeBtn.textContent = '☀️';
}
themeBtn.addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (dark) {
    document.documentElement.removeAttribute('data-theme');
    themeBtn.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
});

// ===== Menu mobile =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ===== Navbar, tombol ke atas, link aktif =====
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  toTop.classList.toggle('show', window.scrollY > 500);

  let current = 'home';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Animasi muncul saat scroll =====
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Tab keahlian + animasi bar =====
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

function fillBars(panel) {
  panel.querySelectorAll('.skill').forEach(s => {
    s.querySelector('.bar i').style.width = s.dataset.level + '%';
  });
}
function resetBars(panel) {
  panel.querySelectorAll('.bar i').forEach(i => (i.style.width = '0'));
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => { p.classList.remove('active'); resetBars(p); });
    tab.classList.add('active');
    const panel = document.getElementById(tab.dataset.tab);
    panel.classList.add('active');
    setTimeout(() => fillBars(panel), 50);
  });
});

// isi bar pertama kali saat bagian Keahlian terlihat
const skillsSection = document.getElementById('skills');
new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) {
    fillBars(document.querySelector('.tab-panel.active'));
    obs.disconnect();
  }
}, { threshold: 0.3 }).observe(skillsSection);

// ===== Penghitung angka =====
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  const isYear = target > 1000;
  let n = isYear ? target - 40 : 0;
  const step = Math.max(1, Math.ceil((target - n) / 50));
  const t = setInterval(() => {
    n += step;
    if (n >= target) { n = target; clearInterval(t); }
    el.textContent = n;
  }, 30);
});

// ===== Form kontak (membuka aplikasi email) =====
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const subject = encodeURIComponent('Pesan dari portofolio - ' + name);
  const body = encodeURIComponent(msg + '\n\nDari: ' + name + ' (' + email + ')');
  window.location.href = `mailto:ezmeraldaunawekla@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('formNote').textContent = 'Terima kasih! Aplikasi email Anda akan terbuka 💗';
  e.target.reset();
});

// ===== Tahun footer =====
document.getElementById('year').textContent = new Date().getFullYear();