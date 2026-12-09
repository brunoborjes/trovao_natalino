// ==========================================
// 1. NEVE DE FUNDO COM PROFUNDIDADE
// ==========================================
const snowCanvas = document.getElementById('snow-canvas');
const snowCtx = snowCanvas.getContext('2d');

let width = (snowCanvas.width = window.innerWidth);
let height = (snowCanvas.height = window.innerHeight);

const flakes = Array.from({ length: 55 }, (_, i) => {
  const isForeground = i < 14;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r: isForeground ? Math.random() * 2.2 + 1.6 : Math.random() * 1.2 + 0.5,
    speed: isForeground ? Math.random() * 0.55 + 0.35 : Math.random() * 0.3 + 0.12,
    drift: Math.random() * 0.45 - 0.22,
    phase: Math.random() * Math.PI * 2,
    opacity: isForeground ? Math.random() * 0.4 + 0.2 : Math.random() * 0.3 + 0.1
  };
});

function animateSnow() {
  snowCtx.clearRect(0, 0, width, height);

  for (const f of flakes) {
    f.phase += 0.012;
    f.y += f.speed;
    f.x += f.drift + Math.sin(f.phase) * 0.2;

    if (f.y > height + 6) {
      f.y = -6;
      f.x = Math.random() * width;
    }
    if (f.x > width + 6) f.x = -6;
    if (f.x < -6) f.x = width + 6;

    snowCtx.beginPath();
    snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    snowCtx.fillStyle = `rgba(251, 247, 240, ${f.opacity})`;
    snowCtx.fill();
  }

  requestAnimationFrame(animateSnow);
}

animateSnow();

// ==========================================
// 2. VOO DO FUSCA TRENÓ + CHUVA DE ESTRELAS FINAS SOBRE O TEXTO
// ==========================================
const heroStage = document.getElementById('hero-stage');
const magicCanvas = document.getElementById('magic-trail-canvas');
const magicCtx = magicCanvas.getContext('2d');
const flyingFusca = document.getElementById('flying-fusca');

let heroW = 0;
let heroH = 0;

function resizeMagicCanvas() {
  if (!heroStage) return;
  const rect = heroStage.getBoundingClientRect();
  heroW = magicCanvas.width = rect.width;
  heroH = magicCanvas.height = rect.height;
}

resizeMagicCanvas();
window.addEventListener('resize', () => {
  width = snowCanvas.width = window.innerWidth;
  height = snowCanvas.height = window.innerHeight;
  resizeMagicCanvas();
});

const trailSparks = [];
const fallingStars = [];

function drawFourPointStar(ctx, x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 2.2);
  grad.addColorStop(0, 'rgba(255, 248, 220, 0.95)');
  grad.addColorStop(0.45, 'rgba(243, 200, 107, 0.45)');
  grad.addColorStop(1, 'rgba(243, 200, 107, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, size * 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  const inner = size * 0.16;
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(inner, -inner, size, 0);
  ctx.quadraticCurveTo(inner, inner, 0, size);
  ctx.quadraticCurveTo(-inner, inner, -size, 0);
  ctx.quadraticCurveTo(-inner, -inner, 0, -size);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function getArcPoint(t, p0, p1, p2) {
  const inv = 1 - t;
  return {
    x: inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x,
    y: inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y
  };
}

let flightProgress = 0.08;
const flightDuration = 9500;
let lastFrameTime = performance.now();

function animateFuscaAndStars(now) {
  const dt = now - lastFrameTime;
  lastFrameTime = now;

  magicCtx.clearRect(0, 0, heroW, heroH);

  flightProgress += dt / flightDuration;
  if (flightProgress > 1.15) {
    flightProgress = -0.12;
  }

  const isMobile = heroW < 640;
  const p0 = { x: -140, y: isMobile ? 96 : 118 };
  const p1 = { x: heroW * 0.5, y: isMobile ? 16 : 22 };
  const p2 = { x: heroW + 140, y: isMobile ? 105 : 132 };

  const t = Math.max(-0.12, Math.min(1.15, flightProgress));
  const pos = getArcPoint(t, p0, p1, p2);
  const nextPos = getArcPoint(t + 0.01, p0, p1, p2);
  const angleRad = Math.atan2(nextPos.y - pos.y, nextPos.x - pos.x);
  const angleDeg = (angleRad * 180) / Math.PI;

  const fuscaW = isMobile ? 102 : 132;
  const fuscaH = isMobile ? 54 : 70;

  if (flyingFusca) {
    flyingFusca.style.transform = `translate(${pos.x - fuscaW * 0.5}px, ${pos.y - fuscaH * 0.5}px) rotate(${angleDeg}deg)`;
  }

  if (pos.x > -80 && pos.x < heroW + 80) {
    const rearX = pos.x - Math.cos(angleRad) * (fuscaW * 0.34);
    const rearY = pos.y - Math.sin(angleRad) * (fuscaW * 0.34) + 4;

    for (let i = 0; i < 3; i++) {
      trailSparks.push({
        x: rearX + (Math.random() - 0.5) * 10,
        y: rearY + (Math.random() - 0.5) * 8,
        vx: -Math.cos(angleRad) * (Math.random() * 0.7 + 0.3) + (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.3) * 0.45,
        size: Math.random() * 2.1 + 0.7,
        life: 1,
        decay: Math.random() * 0.014 + 0.01
      });
    }

    if (Math.random() < 0.42) {
      fallingStars.push({
        x: rearX + (Math.random() - 0.5) * 28,
        y: rearY + 6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: Math.random() * 0.55 + 0.32,
        size: Math.random() * 3.4 + 1.8,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.08 + 0.04,
        life: 1,
        decay: Math.random() * 0.0045 + 0.0035
      });
    }
  }

  for (let i = trailSparks.length - 1; i >= 0; i--) {
    const s = trailSparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.life -= s.decay;

    if (s.life <= 0) {
      trailSparks.splice(i, 1);
      continue;
    }

    magicCtx.save();
    magicCtx.globalAlpha = s.life * 0.85;
    magicCtx.fillStyle = s.life > 0.5 ? '#FFF3C4' : '#F3C86B';
    magicCtx.shadowColor = '#F3C86B';
    magicCtx.shadowBlur = 8;
    magicCtx.beginPath();
    magicCtx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
    magicCtx.fill();
    magicCtx.restore();
  }

  for (let i = fallingStars.length - 1; i >= 0; i--) {
    const st = fallingStars[i];
    st.x += st.vx + Math.sin(st.twinklePhase * 0.5) * 0.12;
    st.y += st.vy;
    st.twinklePhase += st.twinkleSpeed;
    st.life -= st.decay;

    if (st.life <= 0 || st.y > heroH - 20) {
      fallingStars.splice(i, 1);
      continue;
    }

    const twinkle = 0.55 + 0.45 * Math.sin(st.twinklePhase);
    drawFourPointStar(magicCtx, st.x, st.y, st.size, st.life * twinkle);
  }

  requestAnimationFrame(animateFuscaAndStars);
}

requestAnimationFrame(animateFuscaAndStars);

// ==========================================
// 3. LUZ AMBIENTE INTERATIVA & BRILHO NOS CARTÕES
// ==========================================
const orbGold = document.getElementById('orb-gold');
const spotlightCards = document.querySelectorAll('.spotlight-card');

document.addEventListener('mousemove', (e) => {
  const xRatio = (e.clientX / width - 0.5) * 36;
  const yRatio = (e.clientY / height - 0.5) * 24;
  if (orbGold) {
    orbGold.style.transform = `translate(calc(-50% + ${xRatio}px), ${yRatio}px)`;
  }

  spotlightCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

// ==========================================
// 4. REVELAÇÃO SUAVE AO ROLAR
// ==========================================
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// ==========================================
// 5. COPIAR CHAVE PIX
// ==========================================
const copyPixBtn = document.getElementById('copy-pix-btn');
const copyPixLabel = document.getElementById('copy-pix-label');
const pixKeyEl = document.getElementById('pix-key');

if (copyPixBtn && pixKeyEl) {
  copyPixBtn.addEventListener('click', async () => {
    const pixValue = pixKeyEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(pixValue);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = pixValue;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    copyPixBtn.classList.add('copied');
    copyPixLabel.textContent = 'Chave Pix Copiada!';

    setTimeout(() => {
      copyPixBtn.classList.remove('copied');
      copyPixLabel.textContent = 'Copiar Chave Pix';
    }, 2800);
  });
}

// ==========================================
// 6. CAIXINHA DE MÚSICA NATALINA (INICIA AO ACESSAR E SÓ PARA NO BOTÃO)
// ==========================================
const musicBtn = document.getElementById('music-toggle');
const musicLabel = document.getElementById('music-label');

const STORAGE_PAUSED_KEY = 'trovao_music_manually_paused';
const STORAGE_NOTE_KEY = 'trovao_music_note_index';

let audioCtx = null;
let isPlaying = false;
let userPaused = localStorage.getItem(STORAGE_PAUSED_KEY) === 'true';
let currentNoteIndex = parseInt(sessionStorage.getItem(STORAGE_NOTE_KEY) || '0', 10);
let noteTimer = null;

const NOTES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.00,
  A4: 440.00
};

const MELODY = [
  ['E4', 0.34], ['E4', 0.34], ['E4', 0.68],
  ['E4', 0.34], ['E4', 0.34], ['E4', 0.68],
  ['E4', 0.34], ['G4', 0.34], ['C4', 0.50], ['D4', 0.18], ['E4', 1.15],
  ['F4', 0.34], ['F4', 0.34], ['F4', 0.50], ['F4', 0.18],
  ['F4', 0.34], ['E4', 0.34], ['E4', 0.34], ['E4', 0.17], ['E4', 0.17],
  ['E4', 0.34], ['D4', 0.34], ['D4', 0.34], ['E4', 0.34], ['D4', 0.68], ['G4', 0.68],
  ['E4', 0.34], ['E4', 0.34], ['E4', 0.68],
  ['E4', 0.34], ['E4', 0.34], ['E4', 0.68],
  ['E4', 0.34], ['G4', 0.34], ['C4', 0.50], ['D4', 0.18], ['E4', 1.15],
  ['F4', 0.34], ['F4', 0.34], ['F4', 0.50], ['F4', 0.18],
  ['F4', 0.34], ['E4', 0.34], ['E4', 0.34], ['E4', 0.17], ['E4', 0.17],
  ['G4', 0.34], ['G4', 0.34], ['F4', 0.34], ['D4', 0.34], ['C4', 1.35]
];

if (isNaN(currentNoteIndex) || currentNoteIndex < 0 || currentNoteIndex >= MELODY.length) {
  currentNoteIndex = 0;
}

function updateMusicButton() {
  musicBtn.classList.toggle('playing', isPlaying);
  musicLabel.textContent = isPlaying ? 'Pausar trilha' : 'Trilha de Natal';
}

function playCelestaNote(freq, duration) {
  if (!audioCtx || !isPlaying || userPaused) return;

  const now = audioCtx.currentTime;
  const oscMain = audioCtx.createOscillator();
  const gainMain = audioCtx.createGain();
  oscMain.type = 'sine';
  oscMain.frequency.setValueAtTime(freq, now);

  const oscOver = audioCtx.createOscillator();
  const gainOver = audioCtx.createGain();
  oscOver.type = 'triangle';
  oscOver.frequency.setValueAtTime(freq * 2, now);

  gainMain.gain.setValueAtTime(0.0001, now);
  gainMain.gain.exponentialRampToValueAtTime(0.055, now + 0.025);
  gainMain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.6);

  gainOver.gain.setValueAtTime(0.0001, now);
  gainOver.gain.exponentialRampToValueAtTime(0.012, now + 0.015);
  gainOver.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.9);

  oscMain.connect(gainMain);
  oscOver.connect(gainOver);
  gainMain.connect(audioCtx.destination);
  gainOver.connect(audioCtx.destination);

  oscMain.start(now);
  oscOver.start(now);
  oscMain.stop(now + duration * 1.65);
  oscOver.stop(now + duration * 0.95);
}

function stepMelody() {
  if (!isPlaying || !audioCtx || userPaused) return;

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  const [note, dur] = MELODY[currentNoteIndex];
  playCelestaNote(NOTES[note], dur);

  currentNoteIndex = (currentNoteIndex + 1) % MELODY.length;
  sessionStorage.setItem(STORAGE_NOTE_KEY, String(currentNoteIndex));

  const pauseBetweenLoops = currentNoteIndex === 0 ? 0.8 : 0.045;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(stepMelody, (dur + pauseBetweenLoops) * 1000);
}

async function startMusic() {
  if (userPaused) return;

  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();

      audioCtx.onstatechange = () => {
        if (!userPaused && audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      };
    }

    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }

    if (audioCtx.state === 'running' && !isPlaying) {
      isPlaying = true;
      updateMusicButton();
      removeUnlockListeners();
      stepMelody();
    }
  } catch (err) {
    // Aguarda primeira interação caso o navegador bloqueie autoplay inicial
  }
}

function stopMusicByButton() {
  userPaused = true;
  isPlaying = false;
  localStorage.setItem(STORAGE_PAUSED_KEY, 'true');
  clearTimeout(noteTimer);
  updateMusicButton();

  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
}

function handleUnlockInteraction() {
  if (!userPaused && (!isPlaying || (audioCtx && audioCtx.state !== 'running'))) {
    startMusic();
  }
}

const UNLOCK_EVENTS = [
  'pointerdown',
  'pointermove',
  'mousemove',
  'mousedown',
  'touchstart',
  'touchend',
  'keydown',
  'scroll',
  'wheel'
];

function removeUnlockListeners() {
  UNLOCK_EVENTS.forEach((evt) => {
    window.removeEventListener(evt, handleUnlockInteraction);
    document.removeEventListener(evt, handleUnlockInteraction);
  });
}

musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (isPlaying) {
    stopMusicByButton();
  } else {
    userPaused = false;
    localStorage.setItem(STORAGE_PAUSED_KEY, 'false');
    startMusic();
  }
});

document.addEventListener('visibilitychange', () => {
  if (!userPaused && document.visibilityState === 'visible') {
    startMusic();
  }
});

if (!userPaused) {
  startMusic();
  window.addEventListener('DOMContentLoaded', startMusic);
  window.addEventListener('load', startMusic);
  window.addEventListener('pageshow', startMusic);

  UNLOCK_EVENTS.forEach((evt) => {
    window.addEventListener(evt, handleUnlockInteraction, { passive: true });
    document.addEventListener(evt, handleUnlockInteraction, { passive: true });
  });
} else {
  updateMusicButton();
}