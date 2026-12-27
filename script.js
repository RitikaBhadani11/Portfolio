// ===== Interactive Terminal =====
const termBody = document.getElementById('terminal-body');
const termForm = document.getElementById('terminal-form');
const termInput = document.getElementById('terminal-input');

const termCommands = {
  help: 'Available commands: experience, projects, skills, contact, clear',
  experience: 'SDE-1 @ Trustt (Novopay) [Jul 2026–Present] | SDE Intern @ Trustt [Jan–Jun 2026] | SDE Intern @ Bluestock Fintech',
  projects: '1) Agent Reactivation System (Admin Portal) | 2) Agent Bulk Deboarding System (Admin Portal)',
  skills: 'Java, Spring Boot, Spring MVC, REST APIs, Microservices, MySQL, SQL, Apache Kafka, Redis, Gradle, Git, Postman, IntelliJ IDEA',
  contact: 'Email: ritikabhadani98@gmail.com | Phone: +91 82989 19900'
};

function runTermCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === 'clear') {
    termBody.innerHTML = '';
    return;
  }
  const line = document.createElement('div');
  line.className = 'term-line';
  line.innerHTML = `<span class="term-prompt">$</span> ${cmd}`;
  termBody.appendChild(line);

  const out = document.createElement('div');
  out.className = 'term-out';
  out.textContent = termCommands[cmd] || `Command not found: ${cmd}. Try 'help'.`;
  termBody.appendChild(out);
  termBody.scrollTop = termBody.scrollHeight;
}

if (termForm) {
  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runTermCommand(termInput.value);
    termInput.value = '';
  });
}

document.querySelectorAll('.term-chip').forEach((chip) => {
  chip.addEventListener('click', () => runTermCommand(chip.getAttribute('data-cmd')));
});

// ===== 3D Card Tilt Effect =====
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -6;
    const rotateY = ((x - rect.width / 2) / rect.width) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== Interactive Cursor Glow =====
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.12), transparent 70%);
  pointer-events: none;
  transform: translate(-50%, -50%);
  z-index: 0;
  transition: opacity 0.2s ease;
`;
document.body.appendChild(cursorGlow);

window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// ===== Scroll Progress Bar =====
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
root.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== Typing Effect in Hero =====
const roles = [
  'Backend & Microservices Engineer',
  'Java & Spring Boot Developer',
  'Cloud & Distributed Systems Enthusiast'
];
const typedEl = document.getElementById('typed-role');
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function typeLoop() {
  const currentRole = roles[roleIdx];
  if (deleting) {
    charIdx--;
    typedEl.textContent = currentRole.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 35);
  } else {
    charIdx++;
    typedEl.textContent = currentRole.slice(0, charIdx);
    if (charIdx === currentRole.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 60);
  }
}

setTimeout(typeLoop, 1800);

// ===== Scroll Reveal =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });
  navItems.forEach((item) => {
    item.classList.toggle('active', item.getAttribute('href') === `#${current}`);
  });
});

// ===== Toast Helper =====
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ===== Copy to Clipboard =====
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied "${text}" to clipboard!`);
    } catch {
      showToast('Could not copy automatically.');
    }
  });
});

// ===== Footer Year =====
document.getElementById('year').textContent = new Date().getFullYear();
