const openBtn = document.getElementById('openBtn');
const cover   = document.getElementById('cover');
const main    = document.getElementById('main');

const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');

let particles = [];
let animId;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height + canvas.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: -(Math.random() * 0.8 + 0.3),
    size: Math.random() * 2.5 + 0.5,
    opacity: Math.random() * 0.4 + 0.1,
    life: 1,
    decay: Math.random() * 0.003 + 0.001,
    type: Math.random() > 0.7 ? 'ember' : 'ash',
  };
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    ctx.save();
    ctx.globalAlpha = p.opacity * p.life;

    if (p.type === 'ember') {
      ctx.fillStyle = `hsl(${10 + Math.random() * 20}, 80%, 60%)`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = '#ff4020';
    } else {
      ctx.fillStyle = `rgba(200, 180, 160, ${p.opacity})`;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    p.x  += p.vx + Math.sin(Date.now() * 0.001 + i) * 0.3;
    p.y  += p.vy;
    p.life -= p.decay;

    if (p.life <= 0 || p.y < -20) {
      particles[i] = createParticle();
    }
  });

  animId = requestAnimationFrame(drawParticles);
}

function initParticles() {
  resizeCanvas();
  for (let i = 0; i < 60; i++) {
    const p = createParticle();
    p.y = Math.random() * canvas.height;
    particles.push(p);
  }
  drawParticles();
  window.addEventListener('resize', resizeCanvas);
}

initParticles();

openBtn.addEventListener('click', () => {
  cover.classList.add('fade-out');
  setTimeout(() => {
    cancelAnimationFrame(animId);
    cover.style.display = 'none';
    main.classList.remove('hidden');
    initCountdown();
    initScrollFade();
  }, 1000);
});

function initCountdown() {
  const target = new Date('2025-06-14T08:00:00');

  function tick() {
    const diff = target - new Date();
    if (diff <= 0) {
      ['cd-days','cd-hours','cd-minutes','cd-seconds'].forEach(id => {
        document.getElementById(id).textContent = '00';
      });
      return;
    }
    setNum('cd-days',    Math.floor(diff / 86400000));
    setNum('cd-hours',   Math.floor((diff % 86400000) / 3600000));
    setNum('cd-minutes', Math.floor((diff % 3600000) / 60000));
    setNum('cd-seconds', Math.floor((diff % 60000) / 1000));
  }

  function setNum(id, n) {
    const el  = document.getElementById(id);
    const val = String(n).padStart(2, '0');
    if (el && el.textContent !== val) el.textContent = val;
  }

  tick();
  setInterval(tick, 1000);
}

function initScrollFade() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

const defaultWishes = [
  {
    name: 'Budi Santoso',
    msg: 'Selamat menempuh hidup baru. Semoga cinta kalian selalu menyala hangat seperti lilin, tak padam meski diterpa angin.'
  },
  {
    name: 'Rina Wijaya',
    msg: 'Barakallahu lakuma. Semoga menjadi keluarga sakinah, mawaddah, warahmah. Langgeng selamanya. Aamiin.'
  },
];

const wishesList = document.getElementById('wishesList');
defaultWishes.forEach(w => appendWish(w.name, w.msg));

document.getElementById('wish-submit').addEventListener('click', () => {
  const nameEl = document.getElementById('wish-name');
  const msgEl  = document.getElementById('wish-msg');
  const name   = nameEl.value.trim();
  const msg    = msgEl.value.trim();

  if (!name || !msg) {
    [nameEl, msgEl].forEach(el => {
      el.style.borderColor = 'rgba(139,26,42,0.6)';
      setTimeout(() => el.style.borderColor = '', 800);
    });
    return;
  }

  appendWish(name, msg);
  nameEl.value = '';
  msgEl.value  = '';

  const btn = document.getElementById('wish-submit');
  btn.textContent = 'Terkirim ✓';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Kirim Ucapan ◈';
    btn.disabled = false;
  }, 2500);
});

function appendWish(name, msg) {
  const item = document.createElement('div');
  item.classList.add('wish-item');
  item.innerHTML = `<strong>${esc(name)}</strong><p>${esc(msg)}</p>`;
  wishesList.prepend(item);
}

function esc(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}