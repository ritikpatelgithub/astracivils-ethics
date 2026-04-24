/* ============================================================
   UPSC ETHICS PLATFORM — Main Script
   Features: Theme toggle, Navbar, Search, Progress Tracking,
             Bookmarks, Quiz Engine, Animations, Accordions
   ============================================================ */

'use strict';

/* ── DOM Ready ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileNav();
  initSearch();
  initScrollAnimations();
  initSidebarNav();
  initAccordions();
  initTabs();
  initProgress();
  initBookmarks();
  initCaseStudies();
  initQuiz();
  initPYQ();
  initToast();
  initHeroCounter();
});

/* ─────────────────────────────────────────────────────────────
   1. THEME (Dark / Light Mode)
───────────────────────────────────────────────────────────── */
function initTheme() {
  const saved = localStorage.getItem('ethics-theme') || 'light';
  applyTheme(saved);

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('ethics-theme', next);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = theme === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  });
}

/* ─────────────────────────────────────────────────────────────
   2. NAVBAR (Scroll + Active Link)
───────────────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Highlight active nav link based on section
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.3, rootMargin: '-68px 0px 0px 0px' });

    sections.forEach(s => observer.observe(s));
  }
}

/* ─────────────────────────────────────────────────────────────
   3. MOBILE NAVIGATION
───────────────────────────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a, .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   4. SEARCH (Instant Filtering)
───────────────────────────────────────────────────────────── */
function initSearch() {
  const searchInputs = document.querySelectorAll('.search-input, .nav-search input');

  searchInputs.forEach(input => {
    input.addEventListener('input', e => {
      const query = e.target.value.toLowerCase().trim();
      filterContent(query);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; filterContent(''); }
    });
  });
}

function filterContent(query) {
  // Topic cards filtering
  const topicCards = document.querySelectorAll('.topic-card[data-search]');
  if (!topicCards.length) return;

  let hasResults = false;
  topicCards.forEach(card => {
    const text = card.getAttribute('data-search').toLowerCase();
    const match = !query || text.includes(query);
    card.style.display = match ? '' : 'none';
    if (match) hasResults = true;
  });

  const noResults = document.querySelector('.no-results');
  if (noResults) noResults.style.display = hasResults ? 'none' : 'block';
}

/* ─────────────────────────────────────────────────────────────
   5. SCROLL ANIMATIONS (Intersection Observer)
───────────────────────────────────────────────────────────── */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up, .fade-in, .scale-in');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for sibling elements
        const siblings = entry.target.parentElement?.querySelectorAll('.fade-up, .fade-in, .scale-in') || [];
        const idx = Array.from(siblings).indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Math.min(idx * 80, 400));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────────────────────────
   6. SIDEBAR NAVIGATION
───────────────────────────────────────────────────────────── */
function initSidebarNav() {
  const sidebarLinks = document.querySelectorAll('.sidebar-link[data-target]');
  if (!sidebarLinks.length) return;

  const sections = document.querySelectorAll('.content-section[id]');
  const offset = 90;

  // Click to scroll
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.dataset.target);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Highlight on scroll
  if (sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sidebarLinks.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.sidebar-link[data-target="${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.25, rootMargin: '-80px 0px -60% 0px' });

    sections.forEach(s => observer.observe(s));
  }
}

/* ─────────────────────────────────────────────────────────────
   7. ACCORDIONS
───────────────────────────────────────────────────────────── */
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      // Optionally close others in same group
      const group = item.closest('.accordion-group');
      if (group) {
        group.querySelectorAll('.accordion-item.open').forEach(other => {
          if (other !== item) other.classList.remove('open');
        });
      }
      item.classList.toggle('open', !isOpen);
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   8. TABS
───────────────────────────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const buttons = tabGroup.querySelectorAll('.tab-btn');
    const contents = tabGroup.nextElementSibling?.querySelectorAll?.('.tab-content')
      || document.querySelectorAll('.tab-content');

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-content').forEach(tc => {
          tc.classList.toggle('active', tc.id === target || tc.dataset.tab === target);
        });
      });
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   9. PROGRESS TRACKING  (localStorage)
───────────────────────────────────────────────────────────── */
const PROGRESS_KEY = 'ethics-progress';

function getProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
  catch { return {}; }
}

function saveProgress(data) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}

function markTopicComplete(topicId) {
  const p = getProgress();
  p[topicId] = { completed: true, completedAt: Date.now() };
  saveProgress(p);
  updateProgressUI();
  showToast('✅ Topic marked as complete!', 'success');
}

function initProgress() {
  const p = getProgress();

  // Checkboxes
  document.querySelectorAll('.topic-checkbox').forEach(cb => {
    const topicId = cb.dataset.topic;
    cb.checked = !!p[topicId]?.completed;
    cb.addEventListener('change', () => {
      if (cb.checked) markTopicComplete(topicId);
      else {
        const data = getProgress();
        delete data[topicId];
        saveProgress(data);
        updateProgressUI();
      }
    });
  });

  updateProgressUI();
}

function updateProgressUI() {
  const p = getProgress();
  const completed = Object.values(p).filter(v => v.completed).length;

  // Total topics — count all checkboxes
  const total = document.querySelectorAll('.topic-checkbox').length || 9;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  document.querySelectorAll('.overall-fill').forEach(el => {
    el.style.width = pct + '%';
  });
  document.querySelectorAll('.overall-pct').forEach(el => {
    el.textContent = pct + '%';
  });
  document.querySelectorAll('.completed-count').forEach(el => {
    el.textContent = completed;
  });

  // Per-topic progress bars
  document.querySelectorAll('.progress-topic[data-topic]').forEach(row => {
    const topicId = row.dataset.topic;
    const done = !!p[topicId]?.completed;
    const fill = row.querySelector('.progress-topic-fill');
    const pctEl = row.querySelector('.progress-topic-pct');
    if (fill) fill.style.width = done ? '100%' : '0%';
    if (pctEl) pctEl.textContent = done ? '100%' : '0%';
  });
}

/* ─────────────────────────────────────────────────────────────
   10. BOOKMARKS (localStorage)
───────────────────────────────────────────────────────────── */
const BOOKMARK_KEY = 'ethics-bookmarks';

function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARK_KEY)) || []; }
  catch { return []; }
}

function initBookmarks() {
  const bookmarks = getBookmarks();

  document.querySelectorAll('.bookmark-btn').forEach(btn => {
    const topicId = btn.dataset.bookmark;
    if (!topicId) return;
    btn.classList.toggle('active', bookmarks.includes(topicId));

    btn.addEventListener('click', () => {
      const current = getBookmarks();
      const idx = current.indexOf(topicId);
      if (idx === -1) {
        current.push(topicId);
        btn.classList.add('active');
        showToast('🔖 Bookmarked!', 'success');
      } else {
        current.splice(idx, 1);
        btn.classList.remove('active');
        showToast('Bookmark removed', 'info');
      }
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(current));
      renderBookmarkSidebar();
    });
  });

  renderBookmarkSidebar();
}

function renderBookmarkSidebar() {
  const list = document.querySelector('.bookmarks-list');
  if (!list) return;
  const bookmarks = getBookmarks();
  if (!bookmarks.length) {
    list.innerHTML = '<p style="font-size:0.85rem;color:var(--text-muted)">No bookmarks yet. Click the 🔖 icon on any topic.</p>';
    return;
  }
  list.innerHTML = bookmarks.map(id =>
    `<div class="sidebar-link" onclick="scrollToTopic('${id}')">📌 ${id.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}</div>`
  ).join('');
}

function scrollToTopic(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─────────────────────────────────────────────────────────────
   11. CASE STUDIES (Reveal Explanation)
───────────────────────────────────────────────────────────── */
function initCaseStudies() {
  document.querySelectorAll('.reveal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.case-study-card');
      const explanation = card.querySelector('.explanation-box');
      if (explanation) {
        explanation.classList.toggle('show');
        btn.textContent = explanation.classList.contains('show') ? 'Hide Explanation' : 'Show Best Answer';
      }
    });
  });

  document.querySelectorAll('.option-item').forEach(option => {
    option.addEventListener('click', () => {
      const parent = option.closest('.options-list');
      const isCorrect = option.dataset.correct === 'true';
      parent.querySelectorAll('.option-item').forEach(o => {
        o.classList.remove('correct', 'wrong');
      });
      option.classList.add(isCorrect ? 'correct' : 'wrong');
      // Auto-show explanation
      const explanation = option.closest('.case-study-card').querySelector('.explanation-box');
      if (explanation) explanation.classList.add('show');
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   12. QUIZ ENGINE
───────────────────────────────────────────────────────────── */
const quizzes = {};

function initQuiz() {
  document.querySelectorAll('.quiz-container').forEach(quizEl => {
    const quizId = quizEl.id;
    const questionsData = getQuizData(quizId);
    if (!questionsData || !questionsData.length) return;

    quizzes[quizId] = {
      questions: questionsData,
      current: 0,
      score: 0,
      answered: false,
      el: quizEl
    };

    renderQuestion(quizId);
  });
}

function getQuizData(quizId) {
  // Each page defines its quiz data in window.QUIZ_DATA
  if (window.QUIZ_DATA && window.QUIZ_DATA[quizId]) return window.QUIZ_DATA[quizId];
  return null;
}

function renderQuestion(quizId) {
  const quiz = quizzes[quizId];
  if (!quiz) return;
  const { questions, current, score, el } = quiz;
  const q = questions[current];
  if (!q) { showQuizResult(quizId); return; }

  quiz.answered = false;

  const questionEl = el.querySelector('.quiz-question');
  const optionsEl = el.querySelector('.quiz-options');
  const feedbackEl = el.querySelector('.quiz-feedback');
  const progressText = el.querySelector('.quiz-progress-text');
  const progressFill = el.querySelector('.quiz-progress-fill');
  const nextBtn = el.querySelector('.quiz-next-btn');
  const body = el.querySelector('.quiz-body');
  const resultEl = el.querySelector('.quiz-result');

  if (body) body.style.display = 'block';
  if (resultEl) resultEl.classList.remove('show');
  if (feedbackEl) { feedbackEl.className = 'quiz-feedback'; feedbackEl.innerHTML = ''; }
  if (nextBtn) nextBtn.disabled = true;
  if (progressText) progressText.textContent = `Question ${current + 1} of ${questions.length}`;
  if (progressFill) progressFill.style.width = `${((current) / questions.length) * 100}%`;
  if (questionEl) questionEl.textContent = q.question;

  if (optionsEl) {
    optionsEl.innerHTML = q.options.map((opt, i) => `
      <div class="quiz-option" data-index="${i}" role="button" tabindex="0" aria-label="Option ${String.fromCharCode(65+i)}">
        <span class="quiz-option-letter">${String.fromCharCode(65+i)}</span>
        <span>${opt}</span>
      </div>
    `).join('');

    optionsEl.querySelectorAll('.quiz-option').forEach(optEl => {
      optEl.addEventListener('click', () => selectOption(quizId, parseInt(optEl.dataset.index)));
      optEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') selectOption(quizId, parseInt(optEl.dataset.index));
      });
    });
  }
}

function selectOption(quizId, selectedIdx) {
  const quiz = quizzes[quizId];
  if (!quiz || quiz.answered) return;
  quiz.answered = true;

  const q = quiz.questions[quiz.current];
  const isCorrect = selectedIdx === q.correct;
  if (isCorrect) quiz.score++;

  const el = quiz.el;
  const optionsEl = el.querySelector('.quiz-options');
  const feedbackEl = el.querySelector('.quiz-feedback');
  const nextBtn = el.querySelector('.quiz-next-btn');

  optionsEl.querySelectorAll('.quiz-option').forEach((optEl, i) => {
    if (i === q.correct) optEl.classList.add('correct');
    else if (i === selectedIdx) optEl.classList.add('wrong');
  });

  if (feedbackEl) {
    feedbackEl.classList.add('show', isCorrect ? 'correct' : 'wrong');
    feedbackEl.innerHTML = isCorrect
      ? `<span>✅</span> <span><strong>Correct!</strong> ${q.explanation || ''}</span>`
      : `<span>❌</span> <span><strong>Incorrect.</strong> The correct answer is <strong>${q.options[q.correct]}</strong>. ${q.explanation || ''}</span>`;
  }
  if (nextBtn) nextBtn.disabled = false;
}

function nextQuestion(quizId) {
  const quiz = quizzes[quizId];
  if (!quiz) return;
  quiz.current++;
  if (quiz.current >= quiz.questions.length) { showQuizResult(quizId); return; }
  renderQuestion(quizId);
}

function showQuizResult(quizId) {
  const quiz = quizzes[quizId];
  if (!quiz) return;
  const { score, questions, el } = quiz;
  const total = questions.length;
  const pct = Math.round((score / total) * 100);

  const body = el.querySelector('.quiz-body');
  const resultEl = el.querySelector('.quiz-result');
  const progressFill = el.querySelector('.quiz-progress-fill');

  if (body) body.style.display = 'none';
  if (progressFill) progressFill.style.width = '100%';
  if (resultEl) {
    resultEl.classList.add('show');
    const numEl = resultEl.querySelector('.result-score-num');
    const msgEl = resultEl.querySelector('.result-score-msg');
    if (numEl) { numEl.textContent = `${score}/${total}`; }
    if (msgEl) {
      msgEl.textContent = pct >= 80 ? '🏆 Excellent! You have mastered this topic.'
        : pct >= 60 ? '👍 Good attempt! Review the incorrect ones.'
        : '📖 Keep studying! Revisit the key concepts.';
    }
    // Save quiz score
    const quizHistory = JSON.parse(localStorage.getItem('ethics-quiz-history') || '{}');
    quizHistory[quizId] = { score, total, pct, date: Date.now() };
    localStorage.setItem('ethics-quiz-history', JSON.stringify(quizHistory));
  }
}

function restartQuiz(quizId) {
  const quiz = quizzes[quizId];
  if (!quiz) return;
  quiz.current = 0;
  quiz.score = 0;
  quiz.answered = false;
  renderQuestion(quizId);
}

/* ─────────────────────────────────────────────────────────────
   13. PYQ Toggle Answers
───────────────────────────────────────────────────────────── */
function initPYQ() {
  document.querySelectorAll('.pyq-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.pyq-card');
      const answer = card.querySelector('.pyq-answer');
      if (answer) {
        answer.classList.toggle('open');
        btn.innerHTML = answer.classList.contains('open')
          ? '▲ Hide Model Answer'
          : '▼ Show Model Answer';
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   14. TOAST NOTIFICATIONS
───────────────────────────────────────────────────────────── */
let toastContainer = null;

function initToast() {
  toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }
}

function showToast(message, type = 'info', duration = 3000) {
  if (!toastContainer) initToast();
  const icons = { success: '✅', info: 'ℹ️', warning: '⚠️', error: '❌' };
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-text">${message}</span>
    <button class="toast-dismiss" onclick="dismissToast(this.closest('.toast'))">✕</button>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => dismissToast(toast), duration);
}

function dismissToast(toast) {
  if (!toast) return;
  toast.classList.add('remove');
  setTimeout(() => toast.remove(), 350);
}

/* ─────────────────────────────────────────────────────────────
   15. HERO COUNTERS (Animated Numbers)
───────────────────────────────────────────────────────────── */
function initHeroCounter() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target || el.textContent, 10);
  const duration = 1500;
  const start = performance.now();
  const startVal = 0;

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(startVal + (target - startVal) * eased) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ─────────────────────────────────────────────────────────────
   16. SMOOTH SECTION HIGHLIGHTING (Progress Bar in reading)
───────────────────────────────────────────────────────────── */
function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}
initReadingProgress();

/* ─────────────────────────────────────────────────────────────
   17. GLOBAL HELPERS (exposed for inline HTML use)
───────────────────────────────────────────────────────────── */
window.nextQuestion = nextQuestion;
window.restartQuiz = restartQuiz;
window.selectOption = selectOption;
window.showToast = showToast;
window.dismissToast = dismissToast;
window.markTopicComplete = markTopicComplete;
window.scrollToTopic = scrollToTopic;
