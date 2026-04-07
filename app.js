// ============================================================
// UPSC ETHICS PLATFORM — CORE APP LOGIC
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── THEME ──
  const savedTheme = localStorage.getItem('ethics-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ethics-theme', next);
      themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  // ── MOBILE TOPICS PANEL TOGGLE ──
  const menuBtn = document.getElementById('menuBtn');
  const topicsPanel = document.getElementById('topicsPanel');
  const tpOverlay = document.getElementById('tpOverlay');
  function openPanel() { topicsPanel && topicsPanel.classList.add('open'); tpOverlay && tpOverlay.classList.add('show'); }
  function closePanel() { topicsPanel && topicsPanel.classList.remove('open'); tpOverlay && tpOverlay.classList.remove('show'); }
  menuBtn && menuBtn.addEventListener('click', () => topicsPanel && topicsPanel.classList.contains('open') ? closePanel() : openPanel());
  tpOverlay && tpOverlay.addEventListener('click', closePanel);

  // ── ACTIVE NAV LINKS ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  // Highlight .tp-link (left panel)
  document.querySelectorAll('.tp-link[href]').forEach(a => {
    const linkPage = a.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) a.classList.add('active');
  });
  // Highlight .tnav-link (top nav)
  document.querySelectorAll('.tnav-link[href]').forEach(a => {
    const linkPage = a.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) a.classList.add('active');
  });
  // Legacy: close mobile panel on tp-link click
  document.querySelectorAll('.tp-link').forEach(a => {
    a.addEventListener('click', closePanel);
  });

  // ── PROGRESS TRACKING ──
  const PROGRESS_KEY = 'ethics-progress';
  function getProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
    catch { return {}; }
  }
  function saveProgress(p) { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); }
  function setTopicProgress(topicId, pct) {
    const p = getProgress();
    p[topicId] = pct;
    saveProgress(p);
    updateProgressUI(p);
  }
  function updateProgressUI(p) {
    const fills = document.querySelectorAll('[data-progress-topic]');
    fills.forEach(el => {
      const tid = el.dataset.progressTopic;
      const pct = p[tid] || 0;
      el.style.width = pct + '%';
      const label = el.closest('[data-card]')?.querySelector('.pct-label');
      if (label) label.textContent = pct + '%';
    });
    // Overall
    const keys = Object.keys(p);
    if (keys.length > 0) {
      const avg = Math.round(keys.reduce((s, k) => s + p[k], 0) / 9);
      const overall = document.querySelector('.overall-fill');
      if (overall) overall.style.width = avg + '%';
      const overallPct = document.getElementById('overallPct');
      if (overallPct) overallPct.textContent = avg + '%';
    }
    // Sidebar bars
    document.querySelectorAll('.nav-progress-fill[data-nav-topic]').forEach(el => {
      el.style.width = (p[el.dataset.navTopic] || 0) + '%';
    });
  }
  // Init progress
  updateProgressUI(getProgress());

  // Mark topic complete buttons
  document.querySelectorAll('[data-mark-complete]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.markComplete;
      setTopicProgress(tid, 100);
      showToast('✅ Topic marked as complete!', 'success');
      btn.textContent = '✅ Completed';
      btn.disabled = true;
    });
  });

  // ── BOOKMARK SYSTEM ──
  const BM_KEY = 'ethics-bookmarks';
  function getBookmarks() {
    try { return JSON.parse(localStorage.getItem(BM_KEY)) || []; }
    catch { return []; }
  }
  function toggleBookmark(id, title) {
    let bms = getBookmarks();
    const idx = bms.findIndex(b => b.id === id);
    if (idx >= 0) {
      bms.splice(idx, 1);
      showToast('🔖 Bookmark removed', 'info');
    } else {
      bms.push({ id, title, time: Date.now() });
      showToast('🔖 Bookmarked!', 'success');
    }
    localStorage.setItem(BM_KEY, JSON.stringify(bms));
    updateBookmarkUI();
    return idx < 0;
  }
  function updateBookmarkUI() {
    const bms = getBookmarks();
    const ids = bms.map(b => b.id);
    document.querySelectorAll('[data-bookmark]').forEach(btn => {
      btn.classList.toggle('active', ids.includes(btn.dataset.bookmark));
    });
    // Render bookmark list if present
    const bmList = document.getElementById('bookmarkList');
    if (bmList) {
      if (bms.length === 0) {
        bmList.innerHTML = '<p class="text-muted text-small" style="padding:8px 0">No bookmarks yet. Click ★ on any card.</p>';
      } else {
        bmList.innerHTML = bms.map(b =>
          `<div class="quick-link" onclick="window.location.href='${getTopicPage(b.id)}'">
            <span class="ql-icon">🔖</span><span>${b.title}</span><span class="ql-arrow">›</span>
          </div>`
        ).join('');
      }
    }
  }
  function getTopicPage(id) {
    const map = {
      'ethics-human-interface': 'pages/ethics-human-interface.html',
      'human-values': 'pages/human-values.html',
      'attitude': 'pages/attitude.html',
      'aptitude-foundational': 'pages/aptitude-foundational.html',
      'emotional-intelligence': 'pages/emotional-intelligence.html',
      'moral-thinkers': 'pages/moral-thinkers.html',
      'public-service-values': 'pages/public-service-values.html',
      'probity-governance': 'pages/probity-governance.html',
      'case-studies': 'pages/case-studies.html'
    };
    return map[id] || 'index.html';
  }
  document.querySelectorAll('[data-bookmark]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.bookmark;
      const title = btn.dataset.bookmarkTitle || id;
      toggleBookmark(id, title);
    });
  });
  updateBookmarkUI();

  // ── SEARCH ──
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchIndex = [
    { label: 'Ethics & Human Interface', page: 'pages/ethics-human-interface.html', icon: '⚖️' },
    { label: 'Human Values', page: 'pages/human-values.html', icon: '💎' },
    { label: 'Attitude', page: 'pages/attitude.html', icon: '🧭' },
    { label: 'Aptitude & Foundational Values', page: 'pages/aptitude-foundational.html', icon: '🏛️' },
    { label: 'Emotional Intelligence', page: 'pages/emotional-intelligence.html', icon: '🧠' },
    { label: 'Moral Thinkers & Philosophers', page: 'pages/moral-thinkers.html', icon: '📜' },
    { label: 'Public Service Values', page: 'pages/public-service-values.html', icon: '🎯' },
    { label: 'Probity in Governance', page: 'pages/probity-governance.html', icon: '🔍' },
    { label: 'Case Studies', page: 'pages/case-studies.html', icon: '📋' },
    { label: 'Quiz', page: 'quiz.html', icon: '❓' },
    { label: 'Revision Mode', page: 'revision.html', icon: '📝' },
    { label: 'Categorical Imperative (Kant)', page: 'pages/ethics-human-interface.html', icon: '📚' },
    { label: 'Utilitarianism (Mill)', page: 'pages/moral-thinkers.html', icon: '📚' },
    { label: 'Emotional Intelligence (Goleman)', page: 'pages/emotional-intelligence.html', icon: '📚' },
    { label: 'Probity & RTI', page: 'pages/probity-governance.html', icon: '📚' },
    { label: 'Nolan Principles', page: 'pages/public-service-values.html', icon: '📚' },
    { label: 'Kohlberg Moral Development', page: 'pages/ethics-human-interface.html', icon: '📚' },
    { label: 'Dharma & Indian Ethics', page: 'pages/ethics-human-interface.html', icon: '📚' },
    { label: 'Cognitive Dissonance', page: 'pages/attitude.html', icon: '📚' },
  ];
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) { searchResults && searchResults.classList.remove('show'); return; }
      const matches = searchIndex.filter(s => s.label.toLowerCase().includes(q)).slice(0, 7);
      if (matches.length === 0) { searchResults && searchResults.classList.remove('show'); return; }
      searchResults.innerHTML = matches.map(m =>
        `<div class="search-result-item" onclick="window.location.href='${m.page}'">
          <span>${m.icon}</span><span>${m.label}</span>
        </div>`
      ).join('');
      searchResults.classList.add('show');
    });
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults?.contains(e.target)) {
        searchResults?.classList.remove('show');
      }
    });
  }

  // ── TOAST ──
  window.showToast = function(msg, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('removing');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 3000);
  };

  // ── GSAP ANIMATIONS ──
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Fade in hero
    gsap.from('.hero-content > *', {
      y: 30, opacity: 0, duration: 0.7,
      stagger: 0.12, ease: 'power3.out', delay: 0.1
    });

    // Animate cards on scroll
    gsap.utils.toArray('.topic-card, .content-block, .case-study-card, .one-pager').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        y: 30, opacity: 0, duration: 0.6, ease: 'power2.out'
      });
    });

    // Stat counters
    document.querySelectorAll('.count-up').forEach(el => {
      const target = parseInt(el.dataset.target || '0');
      gsap.to({ val: 0 }, {
        val: target, duration: 1.5, ease: 'power1.out', delay: 0.5,
        onUpdate: function() { el.textContent = Math.round(this.targets()[0].val); }
      });
    });

    // Sidebar items
    gsap.from('.nav-item', {
      x: -20, opacity: 0, duration: 0.5,
      stagger: 0.05, ease: 'power2.out', delay: 0.2
    });

    // Progress rings
    document.querySelectorAll('.ring-fill').forEach(el => {
      const target = el.dataset.target || '0';
      const circumference = 2 * Math.PI * 45;
      const offset = circumference - (parseFloat(target) / 100) * circumference;
      el.style.strokeDasharray = circumference;
      el.style.strokeDashoffset = circumference;
      setTimeout(() => { el.style.strokeDashoffset = offset; }, 300);
    });
  }

  // ── QUIZ ENGINE ──
  initQuiz();
  // ── REVISION MODE ──
  initRevision();
  // ── FLASHCARDS ──
  initFlashcards();

});

// ── QUIZ ENGINE ──
function initQuiz() {
  const quizContainer = document.getElementById('quizContainer');
  if (!quizContainer) return;

  let currentQ = 0;
  let score = 0;
  let answered = false;
  let timer;
  let timeLeft = 45;

  const questions = ETHICS_DATA.quiz;
  const totalQ = questions.length;

  function renderQuestion() {
    answered = false;
    timeLeft = 45;
    clearInterval(timer);
    startTimer();
    const q = questions[currentQ];
    const progressPct = ((currentQ) / totalQ) * 100;

    quizContainer.innerHTML = `
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${progressPct}%"></div></div>
      <div class="quiz-header">
        <div>
          <div class="question-num">Question ${currentQ + 1} of ${totalQ}</div>
          <div class="text-small text-muted">${q.topic}</div>
        </div>
        <div class="quiz-timer">⏱ <span id="timerDisplay">${timeLeft}s</span></div>
      </div>
      <div class="quiz-question-box">
        <div class="question-text">${q.q}</div>
      </div>
      <div class="options-grid">
        ${q.opts.map((opt, i) =>
          `<button class="quiz-option" data-idx="${i}" id="opt-${i}">
            <span class="quiz-option-letter">${String.fromCharCode(65+i)}</span>
            <span>${opt}</span>
          </button>`
        ).join('')}
      </div>
      <div class="explanation-box" id="explanationBox">
        <div class="exp-label">💡 Explanation</div>
        ${q.exp}
      </div>
      <div class="quiz-nav">
        <button class="btn btn-ghost" onclick="skipQuestion()">Skip →</button>
        <button class="btn btn-primary" id="nextBtn" onclick="nextQuestion()" disabled>Next Question →</button>
      </div>
    `;

    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => selectOption(parseInt(btn.dataset.idx)));
    });
  }

  function startTimer() {
    const display = document.getElementById('timerDisplay');
    timer = setInterval(() => {
      timeLeft--;
      if (display) display.textContent = timeLeft + 's';
      if (timeLeft <= 10 && display) display.style.color = 'var(--danger)';
      if (timeLeft <= 0) {
        clearInterval(timer);
        if (!answered) autoSkip();
      }
    }, 1000);
  }

  function selectOption(idx) {
    if (answered) return;
    answered = true;
    clearInterval(timer);
    const q = questions[currentQ];
    document.querySelectorAll('.quiz-option').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.ans) btn.classList.add('correct');
      else if (i === idx && idx !== q.ans) btn.classList.add('wrong');
    });
    if (idx === q.ans) score++;
    document.getElementById('explanationBox')?.classList.add('show');
    const nb = document.getElementById('nextBtn');
    if (nb) nb.disabled = false;
  }

  function autoSkip() {
    answered = true;
    const q = questions[currentQ];
    document.querySelectorAll('.quiz-option').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.ans) btn.classList.add('correct');
    });
    document.getElementById('explanationBox')?.classList.add('show');
    const nb = document.getElementById('nextBtn');
    if (nb) nb.disabled = false;
  }

  window.skipQuestion = function() {
    clearInterval(timer);
    nextQuestion();
  };

  window.nextQuestion = function() {
    currentQ++;
    if (currentQ >= totalQ) showResult();
    else renderQuestion();
  };

  function showResult() {
    clearInterval(timer);
    const pct = Math.round((score / totalQ) * 100);
    let grade = pct >= 80 ? '🏆 Excellent!' : pct >= 60 ? '👍 Good' : pct >= 40 ? '📖 Keep Practising' : '💪 Needs Work';
    quizContainer.innerHTML = `
      <div class="quiz-result show">
        <div class="result-score">${pct}%</div>
        <div class="result-label">${grade} — ${score}/${totalQ} correct</div>
        <div style="color:var(--text2);font-size:0.9rem;margin-bottom:32px;">
          ${pct >= 70 ? 'You are quiz-ready for this topic!' : 'Review the explanations and try again to improve your score.'}
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="location.reload()">🔁 Retake Quiz</button>
          <button class="btn btn-secondary" onclick="window.location.href='revision.html'">📝 Revision Mode</button>
          <button class="btn btn-ghost" onclick="window.location.href='index.html'">🏠 Home</button>
        </div>
      </div>
    `;
    // Save score
    const scores = JSON.parse(localStorage.getItem('ethics-quiz-scores') || '[]');
    scores.push({ pct, score, total: totalQ, date: new Date().toLocaleDateString() });
    localStorage.setItem('ethics-quiz-scores', JSON.stringify(scores.slice(-10)));
  }

  // Topic filter
  const topicFilter = document.getElementById('quizTopicFilter');
  if (topicFilter) {
    topicFilter.addEventListener('change', () => {
      currentQ = 0; score = 0;
      renderQuestion();
    });
  }

  renderQuestion();
}

// ── REVISION MODE TABS ──
function initRevision() {
  const tabs = document.querySelectorAll('.rev-tab');
  const panels = document.querySelectorAll('.rev-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('panel-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });
}

// ── FLASHCARDS ──
function initFlashcards() {
  const grid = document.getElementById('flashcardGrid');
  if (!grid || typeof ETHICS_DATA === 'undefined') return;
  grid.innerHTML = ETHICS_DATA.flashcards.map((fc, i) => `
    <div class="flashcard" id="fc-${i}" onclick="this.classList.toggle('flipped')">
      <div class="flashcard-inner">
        <div class="flashcard-front">
          <div>
            <div class="fc-term">${fc.term}</div>
            <div class="fc-hint">Click to reveal</div>
          </div>
        </div>
        <div class="flashcard-back">
          <div class="fc-def">${fc.def}</div>
        </div>
      </div>
    </div>
  `).join('');
}
