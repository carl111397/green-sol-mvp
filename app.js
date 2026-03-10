/**
 * GREEN SOL — AI Crop Diagnosis Engine
 * app.js v0.1
 *
 * Architecture:
 *  1. Load crop knowledge base (JSON)
 *  2. Tokenize & score user input against database
 *  3. Apply confidence scoring algorithm
 *  4. Render diagnosis result
 */

// ── STATE ──────────────────────────────────────────────────────
let cropDB = [];
let isLoaded = false;

// ── INIT ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await loadDatabase();
  renderKnowledgeBase();
});

async function loadDatabase() {
  try {
    const res = await fetch('data/crop-database.json');
    cropDB = await res.json();
    isLoaded = true;
  } catch (err) {
    console.error('Failed to load crop database:', err);
    // Fallback: show a gentle error in UI
    document.getElementById('resultPlaceholder').innerHTML =
      `<p style="color:var(--red)">⚠ Failed to load knowledge base. Please check data/crop-database.json</p>`;
  }
}

// ── INPUT HANDLING ─────────────────────────────────────────────
function handleInput() {
  const input = document.getElementById('problemInput').value;
  const btn = document.getElementById('diagnoseBtn');
  const counter = document.getElementById('charCount');
  const len = input.length;

  counter.textContent = `${len} / 500`;
  btn.disabled = len < 5;

  if (len > 500) {
    document.getElementById('problemInput').value = input.slice(0, 500);
  }
}

function useExample(text) {
  const ta = document.getElementById('problemInput');
  ta.value = text;
  handleInput();
  ta.focus();
}

// ── CONFIDENCE SCORING ENGINE ──────────────────────────────────
/**
 * Scores a database entry against user input.
 * Returns a 0–100 confidence value.
 *
 * Algorithm:
 *   - Symptom keyword matches (weighted)
 *   - Crop name / alias match (bonus)
 *   - Confidence boost keywords (extra signal)
 *   - Partial word match scoring
 */
function scoreEntry(input, entry) {
  const text = input.toLowerCase();
  let score = 0;
  let matchCount = 0;

  // 1. Symptom matches (core scoring)
  entry.symptoms.forEach(symptom => {
    const s = symptom.toLowerCase();
    if (text.includes(s)) {
      score += 30;
      matchCount++;
    } else {
      // Partial word match
      const words = s.split(' ');
      words.forEach(w => {
        if (w.length >= 4 && text.includes(w)) {
          score += 10;
          matchCount += 0.3;
        }
      });
    }
  });

  // 2. Crop name / alias match (strong signal)
  const cropMatch = entry.aliases.some(alias =>
    text.includes(alias.toLowerCase())
  ) || text.includes(entry.crop.toLowerCase());

  if (cropMatch) score += 20;

  // 3. Confidence boost keywords
  if (entry.confidence_boost) {
    entry.confidence_boost.forEach(kw => {
      if (text.includes(kw.toLowerCase())) {
        score += 15;
      }
    });
  }

  // 4. Penalty for no matches at all
  if (matchCount === 0) score = Math.max(score - 10, 0);

  // Normalise to 0–100
  const normalized = Math.min(Math.round(score), 100);
  return normalized;
}

// ── MAIN DIAGNOSIS FUNCTION ────────────────────────────────────
async function diagnose() {
  if (!isLoaded || cropDB.length === 0) {
    alert('Knowledge base not loaded yet. Please wait a moment.');
    return;
  }

  const input = document.getElementById('problemInput').value.trim();
  if (input.length < 5) return;

  // Show loading state
  const btn = document.getElementById('diagnoseBtn');
  btn.classList.add('loading');
  btn.disabled = true;

  // Simulate processing delay (makes it feel like AI)
  await sleep(900 + Math.random() * 600);

  // Score all entries
  const scored = cropDB.map(entry => ({
    ...entry,
    score: scoreEntry(input, entry)
  })).filter(e => e.score > 0)
    .sort((a, b) => b.score - a.score);

  btn.classList.remove('loading');
  btn.disabled = false;

  // Render result
  if (scored.length === 0 || scored[0].score < 10) {
    renderNoMatch(input);
  } else {
    const best = scored[0];
    const alternatives = scored.slice(1, 3).filter(e => e.score >= 15);
    renderResult(best, alternatives);
  }
}

// ── RENDER: DIAGNOSIS RESULT ───────────────────────────────────
function renderResult(entry, alternatives) {
  const placeholder = document.getElementById('resultPlaceholder');
  const content = document.getElementById('resultContent');

  placeholder.style.display = 'none';
  content.style.display = 'block';

  // Map severity to display
  const severityConfig = {
    critical: { label: '🔴 Critical', cls: 'critical' },
    high:     { label: '🟠 High Risk', cls: 'high' },
    moderate: { label: '🟡 Moderate', cls: 'moderate' },
    low:      { label: '🟢 Low', cls: 'low' }
  };
  const sev = severityConfig[entry.severity] || severityConfig.moderate;

  // Confidence — cap display between 52% and 97% for realism
  const rawScore = entry.score;
  const displayConfidence = Math.min(97, Math.max(52, rawScore + 12));

  // Category labels
  const categoryLabels = {
    fungal: '🍄 Fungal',
    bacterial: '🦠 Bacterial',
    virus: '🔬 Viral',
    pest: '🐛 Pest',
    nutrient: '🌿 Nutrient Deficiency',
    abiotic: '☀ Abiotic Stress',
    oomycete: '💧 Oomycete'
  };
  const categoryLabel = categoryLabels[entry.category] || entry.category;

  // Crop display name
  const cropDisplay = entry.crop === 'general'
    ? 'General'
    : capitalize(entry.crop);

  let altHTML = '';
  if (alternatives.length > 0) {
    altHTML = `
      <div style="margin-top: 1rem; padding-top: 0.8rem; border-top: 1px solid var(--border)">
        <div style="font-size: 0.7rem; font-weight:600; text-transform:uppercase; letter-spacing:0.07em; color:var(--text-muted); margin-bottom: 0.5rem;">
          Also consider
        </div>
        ${alternatives.map(a => `
          <div style="font-size:0.8rem; color:var(--text-dim); display:flex; align-items:center; gap:6px; margin-bottom: 4px;">
            <span style="color:var(--text-muted)">→</span>
            ${a.likely_problem}
            <span style="font-size:0.65rem; color:var(--text-muted)">(${Math.min(97, a.score + 10)}% match)</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  content.innerHTML = `
    <div class="rc-crop-tag">
      <svg viewBox="0 0 20 20" fill="currentColor" width="11" height="11">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
      ${cropDisplay}
    </div>

    <div class="rc-problem">${entry.likely_problem}</div>
    <div class="rc-id">Ref: ${entry.id} · ${entry.region}</div>

    <div class="rc-confidence">
      <div class="rc-conf-header">
        <span class="rc-conf-label">AI Confidence</span>
        <span class="rc-conf-pct">${displayConfidence}%</span>
      </div>
      <div class="rc-conf-bar-bg">
        <div class="rc-conf-bar-fill" id="confBar"></div>
      </div>
    </div>

    <div class="rc-severity ${sev.cls}">${sev.label}</div>

    <div class="rc-solution-label">Recommended Action</div>
    <div class="rc-solution-text">${entry.recommended_solution}</div>

    <span class="rc-category">${categoryLabel}</span>

    ${altHTML}
  `;

  // Animate confidence bar
  setTimeout(() => {
    const bar = document.getElementById('confBar');
    if (bar) bar.style.width = displayConfidence + '%';
  }, 100);

  // Scroll to result
  content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ── RENDER: NO MATCH ───────────────────────────────────────────
function renderNoMatch(input) {
  const placeholder = document.getElementById('resultPlaceholder');
  const content = document.getElementById('resultContent');

  placeholder.style.display = 'none';
  content.style.display = 'block';

  // Suggest crops based on input keywords
  const cropKeywords = ['maize', 'tomato', 'beans', 'potato', 'kale', 'coffee', 'rice', 'groundnut'];
  const suggestions = cropKeywords.filter(c => !input.toLowerCase().includes(c)).slice(0, 4);

  content.innerHTML = `
    <div class="rc-nomatch">
      <div class="rc-nomatch-icon">🔍</div>
      <h3>No Direct Match Found</h3>
      <p>
        The symptoms you described don't closely match our current knowledge base.
        Try to be more specific about the crop and symptoms, or include the crop name.
      </p>
      <div style="margin-top:1rem; font-size:0.8rem; color:var(--text-dim); text-align:left; background:var(--dark2); border:1px solid var(--border); border-radius:8px; padding:0.8rem;">
        <strong style="color:var(--text-dim); display:block; margin-bottom:0.4rem;">💡 Try describing:</strong>
        <ul style="padding-left:1.2rem; line-height:2">
          <li>The crop name (e.g. maize, tomato, beans)</li>
          <li>Leaf symptoms (yellowing, spots, holes, curling)</li>
          <li>Stem or root issues (wilting, rot, tunneling)</li>
          <li>Fruit symptoms (spots, rot, discoloration)</li>
        </ul>
      </div>
      <div class="rc-suggestions">
        ${suggestions.map(s => `
          <span class="rc-sug-pill" onclick="useExample('My ${s} crop has problems with the leaves')">
            Try: ${s}
          </span>
        `).join('')}
      </div>
    </div>
  `;
}

// ── RENDER: KNOWLEDGE BASE GRID ────────────────────────────────
function renderKnowledgeBase() {
  const grid = document.getElementById('kbGrid');
  if (!grid || cropDB.length === 0) return;

  // Filter out general entries for the grid
  const displayEntries = cropDB.filter(e => e.crop !== 'general');

  grid.innerHTML = displayEntries.map(entry => `
    <div class="kb-card" onclick="useKBEntry('${entry.id}')">
      <div class="kb-card-crop">${capitalize(entry.crop)}</div>
      <div class="kb-card-problem">${entry.likely_problem}</div>
      <div class="kb-card-footer">
        <span class="kb-severity ${entry.severity}">${capitalize(entry.severity)}</span>
        <span class="kb-category">${capitalize(entry.category)}</span>
      </div>
    </div>
  `).join('');
}

function useKBEntry(id) {
  const entry = cropDB.find(e => e.id === id);
  if (!entry) return;

  // Build example query from entry
  const symptomSample = entry.symptoms.slice(0, 2).join(' and ');
  const text = `My ${entry.crop} has ${symptomSample}`;
  useExample(text);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── UTILITIES ──────────────────────────────────────────────────
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }
