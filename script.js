const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const themeButton = $('#theme');
function setTheme(berry) { document.body.classList.toggle('berry', berry); themeButton.setAttribute('aria-pressed', String(berry)); themeButton.setAttribute('aria-label', berry ? 'Switch to blush pink theme' : 'Switch to berry pink theme'); document.querySelector('meta[name="theme-color"]').content = berry ? '#321c2a' : '#fff8f7'; }
try { setTheme(localStorage.getItem('arunima-v2-theme') === 'berry'); } catch {}
themeButton.addEventListener('click', () => { const berry = !document.body.classList.contains('berry'); setTheme(berry); try { localStorage.setItem('arunima-v2-theme', berry ? 'berry' : 'blush'); } catch {} });
const flower = $('.hero-flower');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const flowerBurst = $('.flower-burst');
const bubbleWaves = [
  ['Python', 'PyTorch', 'λ', 'predict()', '✧', 'LightGBM', 'TensorFlow', '♡'],
  ['XGBoost', '✧', 'A/B testing', 'LoRA', 'fit()', 'RAG', '∇', 'Forecasting'],
  ['♡', 'Calibration', 'LLMs', 'return', '✧', 'Inference', 'Causal ML', '∇']
];
const bubbleLanes = [-.86, .82, -.45, .4, -.69, .63, -.17, .14];
let flowerTurn;
let clearFlowerBurst;

flower.addEventListener('click', () => {
  flowerTurn?.cancel();
  if (!reducedMotion.matches) {
    flowerTurn = flower.animate(
      [{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }],
      { duration: 860, easing: 'cubic-bezier(.22,.72,.27,1)' }
    );
  }

  const still = reducedMotion.matches;
  const waves = still ? bubbleWaves.slice(0, 1) : bubbleWaves;
  const hero = $('.hero');
  flowerBurst.style.height = `${hero.offsetTop + hero.offsetHeight}px`;
  const origin = flower.getBoundingClientRect();
  const floor = flowerBurst.getBoundingClientRect();
  const x = origin.left + origin.width / 2 - floor.left;
  const y = origin.top + origin.height / 2 - floor.top;
  flowerBurst.style.setProperty('--origin-x', `${x}px`);
  flowerBurst.style.setProperty('--origin-y', `${y}px`);
  const card = matchMedia('(max-width: 760px)').matches ? $('.code-sticker') : null;
  const cardTop = card ? card.getBoundingClientRect().top - floor.top : Infinity;
  const floorY = cardTop > y + 40 ? Math.min(floor.height, cardTop) : floor.height;
  flowerBurst.style.setProperty('--fall', `${floorY - y - 7}px`);
  const bubbles = waves.flatMap((wave, waveIndex) => wave.map((label, index) => {
    const bubble = document.createElement('span');
    const lane = bubbleLanes[(index + waveIndex * 3) % bubbleLanes.length];
    bubble.textContent = label;
    const target = Math.max(54, Math.min(floor.width - 54, x + lane * Math.min(230, floor.width * .45)));
    bubble.style.setProperty('--drift', `${target - x}px`);
    bubble.style.setProperty('--lift', `${Math.min(Math.max(0, y - 22), 38 + Math.random() * 82)}px`);
    bubble.style.setProperty('--tilt', `${Math.random() * 34 - 17}deg`);
    bubble.style.setProperty('--delay', `${waveIndex * 880 + index * 105}ms`);
    if (!still) bubble.addEventListener('animationend', () => bubble.remove(), { once: true });
    return bubble;
  }));
  flowerBurst.replaceChildren(...bubbles);
  clearTimeout(clearFlowerBurst);
  if (still) clearFlowerBurst = setTimeout(() => flowerBurst.replaceChildren(), 2400);
});
let toastTimer;
function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('visible'), 3500); }
$$('[data-copy]').forEach(button => button.addEventListener('click', async () => { try { await navigator.clipboard.writeText(button.dataset.copy); toast('Copied: ' + button.dataset.copy); } catch { toast(button.dataset.copy); } }));
const projects = {
  "causal": {
    "title": "Causal Reasoning & LLM Evaluation",
    "summary": "Checking whether language-model answers follow from a causal graph.",
    "approach": "Built a tool-augmented framework with Python, NetworkX, and Pydantic. It checks causal DAGs, intervention queries, backdoor adjustment, and whether the evidence supports a proposed answer.",
    "outcome": "Across 360 problems on 72 held-out graphs, causal correctness rose from 68% to 84% versus direct LLM reasoning. Unsupported answers fell by 78%, and false abstentions were limited to 8%.",
    "tags": [
      "Python",
      "NetworkX",
      "Pydantic",
      "Causal inference"
    ]
  },
  "judge": {
    "title": "LLM-as-a-Judge for Summary Evaluation",
    "summary": "Training a smaller judge to score summaries against their source documents.",
    "approach": "Used a rubric to guide teacher-model judgments on coherence, factual consistency, fluency, and relevance. Distilled those judgments into Qwen2.5-3B with PyTorch and LoRA.",
    "outcome": "Reached 85.5% agreement with human ratings across 1,200 held-out summaries, 12 percentage points above the zero-shot baseline.",
    "tags": [
      "PyTorch",
      "LoRA",
      "Qwen2.5-3B",
      "LLM evaluation"
    ]
  },
  "skincare": {
    "title": "Beyond Star Ratings: Skincare Dissatisfaction",
    "summary": "Why do highly rated skincare products still disappoint some reviewers, and can we predict it for products we have never seen?",
    "approach": "Joined 909K+ Sephora reviews across 2,261 products with catalog, skin-type, ingredient, and history features. Trained LightGBM on seven nested feature sets against logistic regression and matrix-factorization baselines, using chronological splits plus a holdout of product families launched after training. History features use only strictly earlier reviews, and the review's own rating and text are excluded to prevent leakage.",
    "outcome": "On unseen products, average precision was 44% higher than logistic regression, with 2.34x precision lift over the base rate in the top 10% of predictions (paired bootstrap). The reviewer's past reviews and the product's track record carried most of the signal; skin type and ingredients added little.",
    "tags": ["LightGBM", "Python", "Feature ablation", "Temporal holdout", "Bootstrap"]
  },
  "snaptrash": {
    "title": "SnapTrash: CV + LLM Waste Intelligence",
    "summary": "Turning photos of restaurant waste bins into structured data, forecasts, and alerts.",
    "approach": "Photos upload to S3 and trigger AWS Lambda. Rekognition skips near-duplicate images, and a vision LLM (Grok Vision) classifies food and plastic items. Structured scan records land in Databricks Delta Lake, where notebooks compute a sustainability score and Prophet weekly forecasts that FastAPI serves to a React dashboard.",
    "outcome": "An end-to-end pipeline from phone camera to live dashboard, with email and voice alerts when a ZIP code's plastic waste passes 150 kg a week. Built at DataHacks.",
    "tags": ["AWS S3", "AWS Lambda", "Rekognition", "Vision LLM", "Databricks", "Prophet", "FastAPI", "React"]
  },
  "rna": {
    "title": "Graph-Aware RNA Degradation Prediction",
    "summary": "Predicting per-base RNA degradation from sequence, secondary structure, and loop type (Stanford OpenVaccine task) for an AI Coding Gym MLE challenge.",
    "approach": "Computed ViennaRNA base-pair probability matrices and per-position features, then trained graph-aware recurrent models: message passing over sequence, pairing, and probability-weighted edges, convolutional mixing, bidirectional LSTM/GRU layers, and multi-head self-attention. Validated on high-quality folds only, down-weighted noisy training samples, and blended four model variants.",
    "outcome": "Scored 0.20829 MCRMSE, ahead of every AI baseline on the leaderboard (best baseline: 0.20925).",
    "tags": ["PyTorch", "Graph neural nets", "BiLSTM / GRU", "Self-attention", "Ensembling"]
  },
  "ranking": {
    "title": "Personalized Ad Ranking for Housing",
    "summary": "Ranking housing listings and ads from browsing behavior and user–item affinity.",
    "approach": "Built a personalized ranking system with 500K+ clickstream events and 100K+ user profiles. Engineered behavioral features and affinity scores, then used segmentation to improve recommendations and audience targeting.",
    "outcome": "Achieved 15% higher NDCG@10 than a popularity baseline and improved planning-signal quality by 32%.",
    "tags": [
      "Recommender systems",
      "Ranking",
      "Clickstream",
      "NDCG@10"
    ]
  }
};
const dialog = $('#project-dialog'); let opener;
$$('.project-open').forEach(button => button.addEventListener('click', () => { const p = projects[button.dataset.project]; opener = button; $('#dialog-title').textContent = p.title; $('#dialog-summary').textContent = p.summary; $('#dialog-approach').textContent = p.approach; $('#dialog-outcome').textContent = p.outcome; $('#dialog-tags').replaceChildren(...p.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; })); dialog.showModal(); document.body.style.overflow = 'hidden'; }));
$('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; opener?.focus(); });
const sectionObserver = new IntersectionObserver(entries => { entries.forEach(entry => { if(entry.isIntersecting) { $$('.header nav a').forEach(link => { const current = link.hash === '#' + entry.target.id; link.classList.toggle('current', current); if(current) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }); } }); }, {rootMargin:'-10% 0px -65% 0px'});
$$('main section[id]').forEach(section => sectionObserver.observe(section));
// Recommendations are verbatim, attributed content supplied by the portfolio owner.
async function loadRecommendations() {
  try {
    const response = await fetch('recommendations.json');
    if (!response.ok) return;
    const entries = await response.json();
    if (!Array.isArray(entries)) return;
    const cards = [];
    for (const entry of entries) {
      if (!entry || typeof entry.text !== 'string' || !entry.text.trim() || typeof entry.name !== 'string' || !entry.name.trim()) continue;
      const card = document.createElement('article'); card.className = 'recommendation-card';
      const quote = document.createElement('blockquote'); quote.textContent = entry.text;
      const author = document.createElement('div'); author.className = 'recommendation-author';
      let profile;
      try { const url = new URL(entry.profileUrl); if(url.protocol === 'https:' && (url.hostname === 'linkedin.com' || url.hostname.endsWith('.linkedin.com'))) profile = url.href; } catch {}
      const name = document.createElement(profile ? 'a' : 'strong'); name.textContent = entry.name;
      if (profile) { name.href = profile; name.target = '_blank'; name.rel = 'noopener'; }
      author.append(name);
      if (typeof entry.role === 'string' && entry.role.trim()) { const role = document.createElement('p'); role.textContent = entry.role; author.append(role); }
      card.append(quote, author); cards.push(card);
    }
    if (cards.length) { $('#recommendation-cards').replaceChildren(...cards); $('#recommendations').hidden = false; sectionObserver.observe($('#recommendations')); }
  } catch { /* Keep the section hidden until verified recommendations are available. */ }
}
loadRecommendations();

// Milestones: tap a medal to flip it and read the story
const closeMedals = except => $$('.ms-button').forEach(b => { if (b !== except) { b.setAttribute('aria-expanded', 'false'); b.closest('.milestone').classList.remove('open'); } });
$$('.ms-button').forEach(button => button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') === 'true';
  closeMedals(button);
  button.setAttribute('aria-expanded', String(!open));
  button.closest('.milestone').classList.toggle('open', !open);
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMedals(); });
document.addEventListener('click', e => { if (!e.target.closest('.milestone')) closeMedals(); });

// auto-spin: spin the flower once when the page opens
window.addEventListener('load', () => setTimeout(() => flower.click(), 700), { once: true });

// phone: section menu, and work entries start closed
const menuButton = $('.m-menu');
const header = $('.header');
function setMenu(open) { header.classList.toggle('menu-open', open); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close section menu' : 'Open section menu'); }
menuButton.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
$$('.m-drawer a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
document.addEventListener('click', event => { if (!header.contains(event.target)) setMenu(false); });
if (matchMedia('(max-width: 760px)').matches) $$('details.timeline-item').forEach(item => { item.open = false; });
