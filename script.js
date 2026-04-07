/* =========================================================
   PORTFOLIO — script.js
   ---------------------------------------------------------
   All content lives in DEFAULT_DATA.
   Changes via the Edit panel are saved to localStorage.
   Use Export / Import to back up or transfer your data.
   =========================================================

   LOCK SYSTEM
   -----------
   By default the "Edit Site" button is hidden behind a
   password so recruiters can't accidentally open the editor.

   ► To set YOUR password: change EDIT_PASSWORD below.
   ► To unlock: click the padlock icon (bottom-left).
   ► Session-based: auto-locks when the browser tab closes.
   ► Demo mode: add  ?demo  to the URL to auto-unlock for
     LinkedIn / portfolio demos without entering a password.
   ========================================================= */

'use strict';

/* ─────────────────────────────────────────────────────────
   YOUR PASSWORD — change this to something only you know
   ───────────────────────────────────────────────────────── */
const EDIT_PASSWORD = 'rahma2024';   // ← change this!

/* ── SVG icons (reused in rendered HTML) ─────────────────── */
const SVG = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  phone:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l1.01-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
};

/* ── Default data — edit this to change your defaults ────── */
const DEFAULT_DATA = {
  logo:     '<RR />',
  name:     'Rahma Rubi',
  greeting: "Hi, I'm",
  roles: [
    'Backend Developer',
    'Systems Programmer',
    'API Architect',
    'ALX SE Graduate',
    'Open Source Builder'
  ],
  bio: 'ALX-trained backend developer and Fayoum University student passionate about building robust systems, clean APIs, and elegant low-level code.',
  photo:    '',                                  // base64 or URL — set via editor
  github:   'https://github.com/RahmaRubi',
  linkedin: 'https://linkedin.com/in/rahmarubi',
  email:    'rahmaelroby47@gmail.com',
  phone:    '01156639792',
  terminal: {
    username: 'rahma@dev:~',
    whoami:   'rahma_rubi',
    skills1:  'Python · C · Flask · REST APIs',
    skills2:  'SQL · Shell · JavaScript · DevOps',
    status:   'Open to opportunities ✓'
  },
  about: {
    paragraphs: [
      "I'm a backend developer who started my journey at Fayoum University and leveled up through the rigorous ALX Software Engineering Program — building everything from custom Unix shells in C to production-ready REST APIs in Python.",
      "I love the intersection of low-level systems and high-level design: understanding why things work, not just how. Whether it's implementing a search engine from scratch or engineering a RESTful AirBnB-like platform, I write code that is efficient, maintainable, and purposeful.",
      'When I\'m not coding, I\'m deepening my understanding of algorithms, data structures, and DevOps practices to become a more complete engineer.'
    ],
    stats: [
      { number: '18+', label: 'Public Repositories' },
      { number: '4',   label: 'Languages' },
      { number: '3+',  label: 'Full Projects' },
      { number: '2+',  label: 'Years Coding' }
    ]
  },
  skills: [
    { category: 'Languages',        tags: ['Python', 'C', 'C++', 'JavaScript', 'Shell / Bash'] },
    { category: 'Backend & APIs',   tags: ['Flask', 'REST API Design', 'SQLite', 'JSON Serialization', 'Web Scraping'] },
    { category: 'Systems & DevOps', tags: ['Linux / Unix', 'System Engineering', 'DevOps Practices', 'Git & GitHub', 'Command-Line Tools'] },
    { category: 'CS Fundamentals',  tags: ['Data Structures', 'Algorithms', 'OOP', 'Unit Testing', 'Memory Management'] }
  ],
  projects: [
    { icon: '🏠', title: 'AirBnB Clone — REST API',
      desc: 'A full-stack clone of AirBnB featuring a RESTful API backend built with Flask. Includes data models for Users, Places, Cities, States, Amenities, and Reviews with JSON-based persistence, a custom command-line console, and comprehensive unit tests.',
      tags: ['Python', 'Flask', 'REST API', 'OOP', 'JSON'],
      link: 'https://github.com/RahmaRubi/AirBnB_clone_v3', liveLink: '', featured: true },
    { icon: '🔍', title: 'Search Engine',
      desc: 'A keyword-based search engine prototype from the ground up. Features a web crawler that builds an inverted index, optional PageRank scoring, and a Flask web interface — all backed by SQLite.',
      tags: ['Python', 'Flask', 'SQLite', 'Web Crawling', 'PageRank'],
      link: 'https://github.com/RahmaRubi/SearchEngine', liveLink: '', featured: false },
    { icon: '🖥️', title: 'Simple Shell',
      desc: 'A custom UNIX command-line shell written in C. Handles command parsing, process creation with fork/exec, PATH resolution, and built-in commands — demonstrating deep systems programming knowledge.',
      tags: ['C', 'Unix', 'Systems', 'fork/exec'],
      link: 'https://github.com/RahmaRubi/simple_shell', liveLink: '', featured: false },
    { icon: '🎮', title: 'Connect 4',
      desc: 'A fully playable Connect 4 game in C++ featuring game logic, win detection, and an interactive console interface — showcasing algorithmic thinking and OOP in C++.',
      tags: ['C++', 'OOP', 'Algorithms'],
      link: 'https://github.com/RahmaRubi/Connect-4', liveLink: '', featured: false },
    { icon: '🖨️', title: 'Custom printf',
      desc: 'A re-implementation of the standard C printf function, handling format specifiers, variadic arguments, and edge cases — an exercise in deep C programming and standard library internals.',
      tags: ['C', 'Variadic Functions', 'Systems'],
      link: 'https://github.com/RahmaRubi/printf', liveLink: '', featured: false },
    { icon: '📦', title: 'ProjexTracker',
      desc: 'A project tracking tool — currently in early development. Designed to manage and visualize project progress with a clean, developer-focused interface.',
      tags: ['In Progress'], link: 'https://github.com/RahmaRubi/ProjexTracker', liveLink: '', featured: false },
    { icon: '🛒', title: 'E-Commerce Platform',
      desc: 'A full-featured online shopping platform with product listings, a dynamic cart, user authentication, and order management. Built with a clean, responsive UI and a robust backend handling inventory, checkout flow, and secure user sessions.',
      tags: ['Full Stack', 'REST API', 'Authentication', 'CRUD'],
      link: '', liveLink: '', featured: false },
    { icon: '🧠', title: 'Quiz Platform',
      desc: 'An interactive quiz application where users can attempt timed quizzes across multiple categories, track their scores, and view instant feedback on answers. Features an admin panel for creating and managing question banks with support for multiple choice and true/false formats.',
      tags: ['Full Stack', 'Authentication', 'CRUD', 'Real-time'],
      link: '', liveLink: '', featured: false }
  ],
  contact: {
    text: "I'm currently open to backend engineering opportunities, internships, and interesting collaborations. Whether you have a project in mind or just want to say hi — my inbox is always open."
  }
};

/* ── Storage ──────────────────────────────────────────────── */
const STORAGE_KEY = 'portfolio_v1';

// Shallow-merge saved data ON TOP of DEFAULT_DATA so any new
// fields added to DEFAULT_DATA always appear, even when the
// user already has old data saved in localStorage.
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(DEFAULT_DATA);
    const saved = JSON.parse(raw);
    const base  = clone(DEFAULT_DATA);

    // Top-level scalar fields: saved wins (preserves user edits)
    // but if saved still holds the OLD placeholder email, upgrade it
    const OLD_EMAIL = 'rahma@example.com';
    const merged = Object.assign(base, saved);
    if (merged.email === OLD_EMAIL) merged.email = DEFAULT_DATA.email;

    // Nested objects: fill any missing keys from defaults
    ['terminal', 'about', 'contact'].forEach(key => {
      if (saved[key] && typeof saved[key] === 'object') {
        merged[key] = Object.assign(clone(DEFAULT_DATA[key]), saved[key]);
      }
    });

    // New scalar fields that didn't exist in old saves
    if (merged.phone === undefined) merged.phone = DEFAULT_DATA.phone;
    if (merged.photo === undefined) merged.photo = DEFAULT_DATA.photo;

    return merged;
  } catch { return clone(DEFAULT_DATA); }
}
function saveData(d) { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }
function clone(o) { return JSON.parse(JSON.stringify(o)); }

/* ── Helpers ──────────────────────────────────────────────── */
function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function setPath(obj, path, value) {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = isNaN(parts[i]) ? parts[i] : +parts[i];
    cur = cur[k];
    if (cur == null) return;
  }
  const last = parts[parts.length - 1];
  cur[isNaN(last) ? last : +last] = value;
}

/* ── Render ───────────────────────────────────────────────── */
function renderAll(d) {
  /* nav logo */
  document.getElementById('logo-text').textContent = d.logo;

  /* hero avatar */
  const avatarEl = document.getElementById('hero-avatar');
  if (avatarEl) {
    if (d.photo) {
      avatarEl.innerHTML = `<img src="${d.photo}" alt="${esc(d.name)}" class="avatar-img">`;
    } else {
      const initials = d.name.split(' ').map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
      avatarEl.innerHTML = `<span class="avatar-initials">${esc(initials)}</span>`;
    }
  }

  /* hero text */
  document.getElementById('hero-greeting').textContent = d.greeting;
  document.getElementById('hero-name').textContent     = d.name;
  document.getElementById('hero-bio').textContent      = d.bio;
  document.getElementById('footer-name').textContent   = d.name;
  document.title = `${d.name} — ${d.roles[0] || 'Portfolio'}`;
  const ghLink = document.getElementById('hero-github-link');
  ghLink.href = d.github || '#';

  /* terminal */
  const t = d.terminal;
  document.getElementById('terminal-container').innerHTML = `
    <div class="terminal">
      <div class="terminal-bar">
        <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
        <span class="terminal-title">${esc(t.username)}</span>
      </div>
      <div class="terminal-body">
        <p><span class="prompt">$</span> <span class="cmd">whoami</span></p>
        <p class="output">${esc(t.whoami)}</p>
        <p><span class="prompt">$</span> <span class="cmd">cat frameworks.txt</span></p>
        <p class="output">${esc(t.skills1)}</p>
        <p><span class="prompt">$</span> <span class="cmd">cat database.txt</span></p>
        <p class="output">${esc(t.skills2)}</p>
        <p><span class="prompt">$</span> <span class="cmd">cat experience.txt</span></p>
        <p class="output">${esc(t.skills3)}</p>
        <p><span class="prompt">$</span> <span class="cmd">echo $STATUS</span></p>
        <p class="output green-text">${esc(t.status)}</p>
        <p><span class="prompt blink">$</span></p>
      </div>
    </div>`;

  /* about */
  const ab = d.about;
  document.getElementById('about-text').innerHTML =
    ab.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
  document.getElementById('about-stats').innerHTML =
    ab.stats.map(s => `
      <div class="stat-card">
        <span class="stat-number">${esc(s.number)}</span>
        <span class="stat-label">${esc(s.label)}</span>
      </div>`).join('');

  /* skills */
  document.getElementById('skills-grid').innerHTML =
    d.skills.map(cat => `
      <div class="skill-category">
        <h3 class="skill-cat-title">${esc(cat.category)}</h3>
        <div class="skill-tags">${cat.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </div>`).join('');

  /* projects */
  document.getElementById('projects-grid').innerHTML =
    d.projects.map(p => `
      <div class="project-card${p.featured ? ' featured' : ''}">
        <div class="project-header">
          <div class="project-icon">${p.icon || '📁'}</div>
          <div class="project-links">
            ${p.link     ? `<a href="${esc(p.link)}"     target="_blank" rel="noopener" title="GitHub">${SVG.github}</a>` : ''}
            ${p.liveLink ? `<a href="${esc(p.liveLink)}" target="_blank" rel="noopener" title="Live Demo">${SVG.external}</a>` : ''}
          </div>
        </div>
        <h3 class="project-title">${esc(p.title)}</h3>
        <p class="project-desc">${esc(p.desc)}</p>
        <div class="project-tags">${p.tags.map(t => `<span class="tag small">${esc(t)}</span>`).join('')}</div>
      </div>`).join('');
  document.getElementById('projects-github-link').href = d.github || '#';

  /* contact */
  document.getElementById('contact-text').textContent = d.contact.text;
  const cl = [];
  if (d.github)   cl.push({ href: d.github,              icon: SVG.github,   label: 'GitHub',    external: true });
  if (d.linkedin) cl.push({ href: d.linkedin,            icon: SVG.linkedin, label: 'LinkedIn',  external: true });
  if (d.email)    cl.push({ href: `mailto:${d.email}`,   icon: SVG.email,    label: d.email,     external: false });
  if (d.phone)    cl.push({ href: `tel:${d.phone}`,      icon: SVG.phone,    label: d.phone,     external: false });
  document.getElementById('contact-links').innerHTML =
    cl.map(l => `
      <a href="${esc(l.href)}" ${l.external ? 'target="_blank" rel="noopener"' : ''} class="contact-card">
        ${l.icon}<span>${esc(l.label)}</span>
      </a>`).join('');
}

/* ── Typed text ───────────────────────────────────────────── */
let _typedTimer = null;
function startTyped(roles) {
  clearTimeout(_typedTimer);
  const el = document.querySelector('.typed-text');
  if (!el || !roles.length) return;
  let ri = 0, ci = 0, del = false;
  function tick() {
    const w = roles[ri] || '';
    el.textContent = del ? w.slice(0, ci--) : w.slice(0, ci++);
    let ms = del ? 45 : 88;
    if (!del && ci > w.length)      { ms = 1800; del = true; }
    else if (del && ci < 0)         { del = false; ci = 0; ri = (ri + 1) % roles.length; ms = 400; }
    _typedTimer = setTimeout(tick, ms);
  }
  tick();
}

/* ── Scroll reveal ────────────────────────────────────────── */
const _revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const sibs = [...e.target.parentElement.querySelectorAll('.reveal')];
    e.target.style.transitionDelay = `${sibs.indexOf(e.target) * 55}ms`;
    e.target.classList.add('visible');
    _revealObs.unobserve(e.target);
  });
}, { threshold: 0.1 });

const _statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const raw = e.target.querySelector('.stat-number');
    if (raw) {
      const m = raw.textContent.match(/^(\d+)(.*)$/);
      if (m) {
        const target = +m[1], suf = m[2];
        let cur = 0;
        const step = Math.ceil(target / 30);
        const id = setInterval(() => {
          cur = Math.min(cur + step, target);
          raw.textContent = cur + suf;
          if (cur >= target) clearInterval(id);
        }, 40);
      }
    }
    _statsObs.unobserve(e.target);
  });
}, { threshold: 0.5 });

function attachScrollFeatures() {
  document.querySelectorAll(
    '.stat-card, .skill-category, .project-card, .about-text, .contact-inner, .about-stats, .section-title'
  ).forEach(el => {
    el.classList.add('reveal');
    el.classList.remove('visible');
    el.style.transitionDelay = '';
    _revealObs.observe(el);
    if (el.classList.contains('stat-card')) _statsObs.observe(el);
  });
}

/* ── Nav ──────────────────────────────────────────────────── */
function initNav() {
  const nav  = document.getElementById('navbar');
  const hbg  = document.getElementById('hamburger');
  const list = document.querySelector('.nav-links');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
  hbg.addEventListener('click', () => { hbg.classList.toggle('open'); list.classList.toggle('mobile-open'); });
  list.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { hbg.classList.remove('open'); list.classList.remove('mobile-open'); }));

  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section[id]').forEach(s => secObs.observe(s));
}

/* ── Cursor glow ──────────────────────────────────────────── */
function initGlow() {
  if (window.matchMedia('(hover:none)').matches) return;
  const g = document.createElement('div');
  g.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(124,58,237,.06) 0%,transparent 70%);transform:translate(-50%,-50%);will-change:left,top;';
  document.body.appendChild(g);
  let mx = 0, my = 0;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function loop() { g.style.left = mx + 'px'; g.style.top = my + 'px'; requestAnimationFrame(loop); })();
}

/* ── Smooth scroll ────────────────────────────────────────── */
function initSmoothScroll() {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* ================================================================
   EDITOR PANEL
   ================================================================ */
function buildEditor(initialData) {
  const panel   = document.getElementById('editor-panel');
  const overlay = document.getElementById('editor-overlay');
  const toggle  = document.getElementById('edit-toggle');
  let ed = clone(initialData); // working copy (unsaved)

  /* ── Render panel HTML ── */
  function renderPanel() {
    panel.innerHTML = `
      <div class="ep-header">
        <div class="ep-title">
          <span class="ep-title-dot"></span>
          Edit Your Portfolio
        </div>
        <div class="ep-header-actions">
          <button class="ep-icon-btn" id="ep-export" title="Download your data as a backup file">Export</button>
          <button class="ep-icon-btn" id="ep-import-btn" title="Load data from a backup file">Import</button>
          <input type="file" id="ep-import-file" accept=".json" style="display:none">
          <button class="ep-icon-btn danger" id="ep-reset" title="Reset everything to defaults">Reset</button>
          <button class="ep-close-btn" id="ep-close" title="Close">✕</button>
        </div>
      </div>
      <div class="ep-tabs">
        <button class="ep-tab active" data-tab="profile">My Info</button>
        <button class="ep-tab" data-tab="about">About</button>
        <button class="ep-tab" data-tab="skills">Skills</button>
        <button class="ep-tab" data-tab="projects">Projects</button>
        <button class="ep-tab" data-tab="contact">Contact</button>
      </div>
      <div class="ep-body">
        ${tabProfile()}
        ${tabAbout()}
        ${tabSkills()}
        ${tabProjects()}
        ${tabContact()}
      </div>
      <div class="ep-save-bar">
        <button class="ep-save-btn" id="ep-save">Save &amp; Apply Changes</button>
        <span class="ep-saved-label" id="ep-saved">✓ Saved!</span>
      </div>`;

    bindPanelEvents();
  }

  /* ── Tab content builders ── */
  function tabProfile() {
    const previewSrc = ed.photo;
    const initials   = ed.name.split(' ').map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
    return `<div class="ep-section active" id="tab-profile">
      <p class="ep-section-label">Profile Photo</p>
      <div class="ep-photo-row">
        <div class="ep-photo-preview" id="ep-photo-preview">
          ${previewSrc
            ? `<img src="${previewSrc}" alt="Profile photo" class="avatar-img">`
            : `<span class="avatar-initials">${esc(initials)}</span>`}
        </div>
        <div class="ep-photo-actions">
          <button class="ep-add-btn" id="ep-photo-btn">Upload Photo</button>
          <input type="file" id="ep-photo-file" accept="image/*" style="display:none">
          ${previewSrc ? `<button class="ep-list-remove" id="ep-photo-remove" style="margin-top:6px">Remove photo</button>` : ''}
          <p class="ep-hint">Square image recommended.<br>Auto-compressed to save space.</p>
        </div>
      </div>
      <div class="ep-divider"></div>
      <p class="ep-section-label">Personal Info</p>
      <div class="ep-group">
        <label class="ep-label">Your Full Name</label>
        <input class="ep-input" data-path="name" value="${esc(ed.name)}" placeholder="Jane Doe">
      </div>
      <div class="ep-group">
        <label class="ep-label">Greeting Text</label>
        <input class="ep-input" data-path="greeting" value="${esc(ed.greeting)}" placeholder="Hi, I'm">
        <p class="ep-hint">Appears above your name, e.g. "Hi, I'm" or "Hello, I am"</p>
      </div>
      <div class="ep-group">
        <label class="ep-label">Short Bio</label>
        <textarea class="ep-textarea" data-path="bio" placeholder="A short sentence or two about yourself...">${esc(ed.bio)}</textarea>
        <p class="ep-hint">Shown in the hero section. Keep it to 1–2 sentences.</p>
      </div>
      <div class="ep-group">
        <label class="ep-label">Nav Logo / Initials</label>
        <input class="ep-input" data-path="logo" value="${esc(ed.logo)}" placeholder="<JD />">
        <p class="ep-hint">Shown in the top-left navigation bar</p>
      </div>
      <div class="ep-divider"></div>
      <p class="ep-section-label">Your Roles (animated typing)</p>
      <div id="roles-list">
        ${ed.roles.map((r, i) => `
          <div class="ep-list-row">
            <input class="ep-input" data-path="roles.${i}" value="${esc(r)}" placeholder="e.g. Backend Developer">
            <button class="ep-list-remove" data-action="role-remove" data-i="${i}" title="Remove">×</button>
          </div>`).join('')}
      </div>
      <div class="ep-add-row" style="margin-top:8px">
        <input class="ep-input" id="new-role" placeholder="Add a new role...">
        <button class="ep-add-btn" data-action="role-add">+ Add</button>
      </div>
      <p class="ep-hint" style="margin-top:6px">These cycle in the animated text under your name</p>
      <div class="ep-divider"></div>
      <p class="ep-section-label">Terminal Widget</p>
      <div class="ep-group">
        <label class="ep-label">Username (terminal title bar)</label>
        <input class="ep-input" data-path="terminal.username" value="${esc(ed.terminal.username)}" placeholder="you@dev:~">
      </div>
      <div class="ep-group">
        <label class="ep-label">whoami output</label>
        <input class="ep-input" data-path="terminal.whoami" value="${esc(ed.terminal.whoami)}" placeholder="your_name">
      </div>
      <div class="ep-group">
        <label class="ep-label">Skills line 1</label>
        <input class="ep-input" data-path="terminal.skills1" value="${esc(ed.terminal.skills1)}" placeholder="Python · JavaScript · Go">
      </div>
      <div class="ep-group">
        <label class="ep-label">Skills line 2</label>
        <input class="ep-input" data-path="terminal.skills2" value="${esc(ed.terminal.skills2)}" placeholder="Docker · AWS · Postgres">
      </div>
      <div class="ep-group">
        <label class="ep-label">Skills line 3</label>
        <input class="ep-input" data-path="terminal.skills3" value="${esc(ed.terminal.skills2)}" placeholder="Docker · AWS · Postgres">
      </div>
      <div class="ep-group">
        <label class="ep-label">Status message</label>
        <input class="ep-input" data-path="terminal.status" value="${esc(ed.terminal.status)}" placeholder="Open to opportunities ✓">
      </div>
    </div>`;
  }

  function tabAbout() {
    return `<div class="ep-section" id="tab-about">
      <p class="ep-section-label">About Me Paragraphs</p>
      ${ed.about.paragraphs.map((p, i) => `
        <div class="ep-group">
          <label class="ep-label">Paragraph ${i + 1}</label>
          <textarea class="ep-textarea" data-path="about.paragraphs.${i}" style="min-height:96px">${esc(p)}</textarea>
        </div>`).join('')}
      <div class="ep-divider"></div>
      <p class="ep-section-label">Highlight Stats</p>
      <div id="stats-list">
        ${ed.about.stats.map((s, i) => `
          <div class="ep-stat-row">
            <input class="ep-input" data-path="about.stats.${i}.number" value="${esc(s.number)}" placeholder="18+">
            <input class="ep-input" data-path="about.stats.${i}.label"  value="${esc(s.label)}"  placeholder="Stat Label">
            <button class="ep-list-remove" data-action="stat-remove" data-i="${i}" title="Remove">×</button>
          </div>`).join('')}
      </div>
      <button class="ep-add-card-btn" data-action="stat-add" style="margin-top:8px">+ Add a Stat</button>
    </div>`;
  }

  function tabSkills() {
    return `<div class="ep-section" id="tab-skills">
      <p class="ep-section-label">Skill Categories</p>
      <div class="ep-card-list">
        ${ed.skills.map((cat, i) => `
          <div class="ep-card" id="skill-card-${i}">
            <div class="ep-card-head" data-action="card-toggle" data-card="skill-card-${i}">
              <span class="ep-card-head-title">${esc(cat.category)}</span>
              <button class="ep-card-remove" data-action="skill-cat-remove" data-i="${i}" title="Delete category">Delete</button>
              <span class="ep-card-chevron">▼</span>
            </div>
            <div class="ep-card-body">
              <div class="ep-group">
                <label class="ep-label">Category Name</label>
                <input class="ep-input" data-path="skills.${i}.category" value="${esc(cat.category)}" placeholder="e.g. Languages">
              </div>
              <label class="ep-label">Skills in this category</label>
              <div class="ep-tag-list" id="skill-tags-${i}">
                ${cat.tags.map((t, j) => `
                  <span class="ep-tag-chip">${esc(t)}
                    <button class="ep-chip-remove" data-action="skill-tag-remove" data-i="${i}" data-j="${j}" title="Remove">×</button>
                  </span>`).join('')}
              </div>
              <div class="ep-add-row">
                <input class="ep-input" id="new-skill-tag-${i}" placeholder="Add a skill...">
                <button class="ep-add-btn" data-action="skill-tag-add" data-i="${i}">+ Add</button>
              </div>
            </div>
          </div>`).join('')}
        <button class="ep-add-card-btn" data-action="skill-cat-add">+ Add Skill Category</button>
      </div>
    </div>`;
  }

  function tabProjects() {
    return `<div class="ep-section" id="tab-projects">
      <p class="ep-section-label">Your Projects</p>
      <div class="ep-card-list">
        ${ed.projects.map((p, i) => `
          <div class="ep-card" id="proj-card-${i}">
            <div class="ep-card-head" data-action="card-toggle" data-card="proj-card-${i}">
              <span style="font-size:1.1rem;flex-shrink:0">${p.icon || '📁'}</span>
              <span class="ep-card-head-title">${esc(p.title)}</span>
              <button class="ep-card-remove" data-action="proj-remove" data-i="${i}" title="Delete project">Delete</button>
              <span class="ep-card-chevron">▼</span>
            </div>
            <div class="ep-card-body">
              <div class="ep-group" style="display:flex;gap:8px;align-items:flex-end">
                <div>
                  <label class="ep-label">Icon</label>
                  <input class="ep-input ep-emoji-input" data-path="projects.${i}.icon" value="${esc(p.icon)}" placeholder="📁">
                </div>
                <div style="flex:1">
                  <label class="ep-label">Project Title</label>
                  <input class="ep-input" data-path="projects.${i}.title" value="${esc(p.title)}" placeholder="My Project">
                </div>
              </div>
              <div class="ep-group">
                <label class="ep-label">Description</label>
                <textarea class="ep-textarea" data-path="projects.${i}.desc">${esc(p.desc)}</textarea>
              </div>
              <div class="ep-group">
                <label class="ep-label">GitHub / Code Link</label>
                <input class="ep-input" data-path="projects.${i}.link" value="${esc(p.link)}" placeholder="https://github.com/you/project" type="url">
              </div>
              <div class="ep-group">
                <label class="ep-label">Live Demo Link <span style="opacity:.5;font-weight:400;text-transform:none">(optional)</span></label>
                <input class="ep-input" data-path="projects.${i}.liveLink" value="${esc(p.liveLink || '')}" placeholder="https://your-site.com" type="url">
              </div>
              <div class="ep-group">
                <label class="ep-label">Tags</label>
                <div class="ep-tag-list" id="proj-tags-${i}">
                  ${p.tags.map((t, j) => `
                    <span class="ep-tag-chip">${esc(t)}
                      <button class="ep-chip-remove" data-action="proj-tag-remove" data-i="${i}" data-j="${j}">×</button>
                    </span>`).join('')}
                </div>
                <div class="ep-add-row">
                  <input class="ep-input" id="new-proj-tag-${i}" placeholder="Add a tag...">
                  <button class="ep-add-btn" data-action="proj-tag-add" data-i="${i}">+ Add</button>
                </div>
              </div>
              <label class="ep-checkbox-row">
                <input type="checkbox" data-path="projects.${i}.featured" ${p.featured ? 'checked' : ''}>
                Mark as Featured (shown in a wider card)
              </label>
            </div>
          </div>`).join('')}
        <button class="ep-add-card-btn" data-action="proj-add">+ Add Project</button>
      </div>
    </div>`;
  }

  function tabContact() {
    return `<div class="ep-section" id="tab-contact">
      <p class="ep-section-label">Contact Message</p>
      <div class="ep-group">
        <label class="ep-label">Message</label>
        <textarea class="ep-textarea" data-path="contact.text" style="min-height:110px">${esc(ed.contact.text)}</textarea>
        <p class="ep-hint">Shown above your contact icons. Tell visitors how to reach you.</p>
      </div>
      <div class="ep-divider"></div>
      <p class="ep-section-label">Social & Contact Links</p>
      <div class="ep-group">
        <label class="ep-label">GitHub Profile URL</label>
        <input class="ep-input" data-path="github" value="${esc(ed.github)}" placeholder="https://github.com/yourname" type="url">
      </div>
      <div class="ep-group">
        <label class="ep-label">LinkedIn Profile URL</label>
        <input class="ep-input" data-path="linkedin" value="${esc(ed.linkedin)}" placeholder="https://linkedin.com/in/yourname" type="url">
      </div>
      <div class="ep-group">
        <label class="ep-label">Email Address</label>
        <input class="ep-input" data-path="email" value="${esc(ed.email)}" placeholder="you@example.com" type="email">
      </div>
      <div class="ep-group">
        <label class="ep-label">Phone Number</label>
        <input class="ep-input" data-path="phone" value="${esc(ed.phone || '')}" placeholder="e.g. 01156639792" type="tel">
        <p class="ep-hint">Leave any field blank to hide it from the page.</p>
      </div>
    </div>`;
  }

  /* ── Refresh a single tab without closing the panel ── */
  function refreshTab(name) {
    const builders = { profile: tabProfile, about: tabAbout, skills: tabSkills, projects: tabProjects, contact: tabContact };
    const old = document.getElementById(`tab-${name}`);
    if (!old) return;
    const wasActive = old.classList.contains('active');
    const tmp = document.createElement('div');
    tmp.innerHTML = builders[name]();
    const neu = tmp.firstElementChild;
    if (wasActive) neu.classList.add('active');
    old.replaceWith(neu);
  }

  /* ── Event wiring ── */
  function bindPanelEvents() {
    /* tabs */
    panel.querySelectorAll('.ep-tab').forEach(btn => btn.addEventListener('click', () => {
      panel.querySelectorAll('.ep-tab').forEach(b => b.classList.remove('active'));
      panel.querySelectorAll('.ep-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    }));

    /* close / overlay */
    document.getElementById('ep-close').addEventListener('click', closePanel);
    overlay.addEventListener('click', closePanel);

    /* save */
    document.getElementById('ep-save').addEventListener('click', () => {
      saveData(ed);
      renderAll(ed);
      startTyped(ed.roles);
      attachScrollFeatures();
      const lbl = document.getElementById('ep-saved');
      lbl.classList.add('show');
      setTimeout(() => lbl.classList.remove('show'), 2200);
    });

    /* export */
    document.getElementById('ep-export').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(ed, null, 2)], { type: 'application/json' }));
      a.download = 'portfolio-backup.json';
      a.click();
    });

    /* import */
    document.getElementById('ep-import-btn').addEventListener('click', () => document.getElementById('ep-import-file').click());
    document.getElementById('ep-import-file').addEventListener('change', e => {
      const f = e.target.files[0];
      if (!f) return;
      new Response(f).json().then(data => {
        ed = data;
        saveData(ed);
        renderAll(ed);
        startTyped(ed.roles);
        attachScrollFeatures();
        renderPanel(); // rebuild entire editor with new data
        alert('Portfolio imported successfully!');
      }).catch(() => alert('Could not read the file. Please use a file exported from this portfolio.'));
      e.target.value = '';
    });

    /* reset */
    document.getElementById('ep-reset').addEventListener('click', () => {
      if (!confirm('Reset all content to the original defaults? This cannot be undone.')) return;
      ed = clone(DEFAULT_DATA);
      saveData(ed);
      renderAll(ed);
      startTyped(ed.roles);
      attachScrollFeatures();
      renderPanel();
    });

    /* photo upload */
    panel.addEventListener('click', e => {
      if (e.target.id === 'ep-photo-btn' || e.target.closest('#ep-photo-btn')) {
        document.getElementById('ep-photo-file').click();
      }
      if (e.target.id === 'ep-photo-remove') {
        ed.photo = '';
        document.getElementById('hero-avatar') && renderAll(ed);
        refreshTab('profile');
      }
    });
    panel.addEventListener('change', e => {
      if (e.target.id !== 'ep-photo-file') return;
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        // resize to max 400px via canvas
        const img = new Image();
        img.onload = () => {
          const max = 400;
          const ratio = Math.min(max / img.width, max / img.height, 1);
          const canvas = document.createElement('canvas');
          canvas.width  = Math.round(img.width  * ratio);
          canvas.height = Math.round(img.height * ratio);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          ed.photo = canvas.toDataURL('image/jpeg', 0.88);
          renderAll(ed);
          refreshTab('profile');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    /* field input (text inputs / textareas) */
    panel.addEventListener('input', e => {
      const path = e.target.dataset.path;
      if (!path) return;
      const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setPath(ed, path, val);
    });

    /* checkbox change */
    panel.addEventListener('change', e => {
      if (e.target.type !== 'checkbox') return;
      const path = e.target.dataset.path;
      if (path) setPath(ed, path, e.target.checked);
    });

    /* action buttons (add / remove items, toggle cards) */
    panel.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn || btn.tagName === 'INPUT') return;
      const action = btn.dataset.action;
      const i = btn.dataset.i !== undefined ? +btn.dataset.i : null;
      const j = btn.dataset.j !== undefined ? +btn.dataset.j : null;

      if (action === 'card-toggle') {
        document.getElementById(btn.dataset.card).classList.toggle('open');
        return;
      }

      /* roles */
      if (action === 'role-remove') { ed.roles.splice(i, 1); refreshTab('profile'); }
      if (action === 'role-add') {
        const inp = document.getElementById('new-role');
        const v = inp.value.trim();
        if (v) { ed.roles.push(v); refreshTab('profile'); }
        return;
      }

      /* stats */
      if (action === 'stat-remove') { ed.about.stats.splice(i, 1); refreshTab('about'); }
      if (action === 'stat-add')    { ed.about.stats.push({ number: '0', label: 'New Stat' }); refreshTab('about'); }

      /* skill categories */
      if (action === 'skill-cat-remove') { ed.skills.splice(i, 1); refreshTab('skills'); }
      if (action === 'skill-cat-add')    { ed.skills.push({ category: 'New Category', tags: [] }); refreshTab('skills'); }

      /* skill tags */
      if (action === 'skill-tag-remove') { ed.skills[i].tags.splice(j, 1); refreshTab('skills'); }
      if (action === 'skill-tag-add') {
        const inp = document.getElementById(`new-skill-tag-${i}`);
        const v = inp.value.trim();
        if (v) { ed.skills[i].tags.push(v); refreshTab('skills'); }
        return;
      }

      /* projects */
      if (action === 'proj-remove') { ed.projects.splice(i, 1); refreshTab('projects'); }
      if (action === 'proj-add') {
        ed.projects.push({ icon: '📁', title: 'New Project', desc: 'Describe your project here.', tags: [], link: '', liveLink: '', featured: false });
        refreshTab('projects');
      }

      /* project tags */
      if (action === 'proj-tag-remove') { ed.projects[i].tags.splice(j, 1); refreshTab('projects'); }
      if (action === 'proj-tag-add') {
        const inp = document.getElementById(`new-proj-tag-${i}`);
        const v = inp.value.trim();
        if (v) { ed.projects[i].tags.push(v); refreshTab('projects'); }
        return;
      }
    });
  }

  /* ── Open / Close ── */
  function openPanel() {
    ed = clone(loadData()); // sync with latest saved state
    renderPanel();
    panel.classList.add('open');
    overlay.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    toggle.classList.add('panel-open');
    toggle.querySelector('span').textContent = 'Close';
  }
  function closePanel() {
    panel.classList.remove('open');
    overlay.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    toggle.classList.remove('panel-open');
    toggle.querySelector('span').textContent = 'Edit Site';
  }

  toggle.addEventListener('click', () => panel.classList.contains('open') ? closePanel() : openPanel());
}

/* ================================================================
   LOCK SYSTEM
   ================================================================ */
const _LOCK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
</svg>`;

const _UNLOCK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
  <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
</svg>`;

function isUnlocked() { return sessionStorage.getItem('portfolio_unlocked') === '1'; }
function setUnlocked(v) {
  v ? sessionStorage.setItem('portfolio_unlocked', '1')
    : sessionStorage.removeItem('portfolio_unlocked');
}

function initLockSystem(data) {
  const editToggle = document.getElementById('edit-toggle');

  /* ── Demo mode: ?demo in URL auto-unlocks ── */
  if (new URLSearchParams(location.search).has('demo')) {
    setUnlocked(true);
  }

  /* ── Lock button (bottom-left) ── */
  const lockBtn = document.createElement('button');
  lockBtn.id = 'lock-btn';
  lockBtn.className = 'lock-btn';
  document.body.appendChild(lockBtn);

  /* ── Password modal ── */
  const modalEl = document.createElement('div');
  modalEl.id = 'lock-modal';
  modalEl.innerHTML = `
    <div class="lock-box">
      <div class="lock-box-icon" id="lock-icon-anim">${_LOCK_SVG}</div>
      <h3 class="lock-box-title">Owner Access</h3>
      <p class="lock-box-sub">Enter your password to unlock editing</p>
      <div class="lock-input-wrap">
        <input type="password" id="lock-pw-input" class="lock-input" placeholder="Password" autocomplete="current-password">
        <button class="lock-eye-btn" id="lock-eye" title="Show/hide password">
          <svg id="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
      <p class="lock-error" id="lock-error">Incorrect password — try again</p>
      <div class="lock-actions">
        <button class="lock-cancel-btn" id="lock-cancel">Cancel</button>
        <button class="lock-submit-btn" id="lock-submit">Unlock</button>
      </div>
      <p class="lock-tip">Tip: add <code>?demo</code> to the URL to share a fully editable demo</p>
    </div>`;
  document.body.appendChild(modalEl);

  /* ── State sync ── */
  function syncState() {
    const unlocked = isUnlocked();
    editToggle.style.display = unlocked ? 'flex' : 'none';
    lockBtn.innerHTML  = unlocked ? _UNLOCK_SVG : _LOCK_SVG;
    lockBtn.title      = unlocked ? 'Lock — hide editor from visitors' : 'Owner login';
    lockBtn.classList.toggle('unlocked', unlocked);
  }

  /* ── Modal helpers ── */
  function openModal() {
    document.getElementById('lock-pw-input').value = '';
    document.getElementById('lock-error').style.opacity = '0';
    modalEl.classList.add('open');
    setTimeout(() => document.getElementById('lock-pw-input').focus(), 80);
  }
  function closeModal() {
    modalEl.classList.remove('open');
    modalEl.classList.remove('shake');
  }
  function wrongPassword() {
    const box = modalEl.querySelector('.lock-box');
    box.classList.remove('shake');
    void box.offsetWidth; // reflow to restart animation
    box.classList.add('shake');
    document.getElementById('lock-error').style.opacity = '1';
    document.getElementById('lock-pw-input').value = '';
    document.getElementById('lock-pw-input').focus();
  }
  function tryUnlock() {
    if (document.getElementById('lock-pw-input').value === EDIT_PASSWORD) {
      setUnlocked(true);
      syncState();
      closeModal();
      buildEditor(data);          // attach editor now that it's unlocked
    } else {
      wrongPassword();
    }
  }

  /* ── Events ── */
  lockBtn.addEventListener('click', () => {
    if (isUnlocked()) {
      // Lock immediately
      setUnlocked(false);
      syncState();
      // Close editor panel if open
      const panel = document.getElementById('editor-panel');
      const overlay = document.getElementById('editor-overlay');
      panel.classList.remove('open');
      overlay.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
      editToggle.classList.remove('panel-open');
      editToggle.querySelector('span').textContent = 'Edit Site';
    } else {
      openModal();
    }
  });

  document.getElementById('lock-submit').addEventListener('click', tryUnlock);
  document.getElementById('lock-cancel').addEventListener('click', closeModal);
  document.getElementById('lock-pw-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') tryUnlock();
    if (e.key === 'Escape') closeModal();
  });
  modalEl.addEventListener('click', e => { if (e.target === modalEl) closeModal(); });

  /* show/hide password */
  document.getElementById('lock-eye').addEventListener('click', () => {
    const inp = document.getElementById('lock-pw-input');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });

  syncState();

  /* If already unlocked (e.g. demo mode or previous unlock this session),
     attach the editor right away */
  if (isUnlocked()) buildEditor(data);
}

/* ================================================================
   INIT
   ================================================================ */
(function init() {
  document.getElementById('year').textContent = new Date().getFullYear();

  const data = loadData();
  renderAll(data);
  startTyped(data.roles);
  attachScrollFeatures();
  initNav();
  initGlow();
  initSmoothScroll();
  initLockSystem(data);   // handles editor attachment internally
})();
