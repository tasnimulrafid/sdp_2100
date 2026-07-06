/**
 * app.js — Shared utilities, navigation, toast notifications
 * Smart Study Companion
 */

// ── Storage Helpers ──────────────────────────────────────────────────────────

/**
 * Save data to localStorage under a given key.
 * @param {string} key
 * @param {*} data
 */
function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('saveData error:', e);
  }
}

/**
 * Load data from localStorage.
 * @param {string} key
 * @param {*} defaultValue - value to return if key not found
 */
function loadData(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    console.error('loadData error:', e);
    return defaultValue;
  }
}

/**
 * Delete a key from localStorage.
 * @param {string} key
 */
function deleteData(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('deleteData error:', e);
  }
}

// ── Toast Notifications ──────────────────────────────────────────────────────

(function initToasts() {
  const container = document.createElement('div');
  container.className = 'toast-container';
  document.body.appendChild(container);
  window._toastContainer = container;
})();

/**
 * Show a toast notification.
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 * @param {number} duration  ms
 */
function showToast(message, type = 'info', duration = 3000) {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span>${message}`;
  window._toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

// ── Navigation Active State ──────────────────────────────────────────────────

function setActiveNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

// ── Mobile Menu Toggle ───────────────────────────────────────────────────────

function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.setAttribute('aria-expanded', 'false');

  function closeMenu() {
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', closeMenu)
  );

  document.addEventListener('click', e => {
    if (!links.classList.contains('open')) return;
    if (links.contains(e.target) || toggle.contains(e.target)) return;
    closeMenu();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
}

// ── User Session (display name in nav) ──────────────────────────────────────

function initNavUser() {
  const user = loadData('ssc_current_user');
  const userEl = document.querySelector('.nav-user-name');
  const avatarEl = document.querySelector('.nav-avatar');
  if (!user) return;

  if (userEl) userEl.textContent = user.name.split(' ')[0];
  if (avatarEl) avatarEl.textContent = user.name.charAt(0).toUpperCase();
}

function logout() {
  deleteData('ssc_current_user');
  location.href = 'login.html';
}

// ── Date/Time Helpers ────────────────────────────────────────────────────────

function getToday() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = n => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

function getLast30Days() {
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

function dayLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

function monthLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ── Auth Guard ───────────────────────────────────────────────────────────────

function requireLogin() {
  const user = loadData('ssc_current_user');
  if (!user) {
    location.href = 'login.html';
    return false;
  }
  return true;
}

// ── Init on Load ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initMobileMenu();
  initNavUser();
  if (typeof initTheme === 'function') initTheme();
});

// Expose globally
window.SSC = {
  saveData, loadData, deleteData,
  showToast, formatDuration, formatTime,
  getToday, getLast7Days, getLast30Days,
  dayLabel, monthLabel, requireLogin, logout
};

// -- Theme Switcher ----------------------------------------------------------
function initTheme() {
  const currentTheme = localStorage.getItem('ssc_theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'theme-toggle-btn';
    toggleBtn.innerHTML = currentTheme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    toggleBtn.title = "Toggle Dark/Light Mode";
    
    toggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('ssc_theme', newTheme);
      toggleBtn.innerHTML = newTheme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
      
      // Update charts if Chart.js is present
      if (window.Chart) {
        Chart.defaults.color = newTheme === 'dark' ? '#6B7A99' : '#6B7A99';
        Chart.defaults.borderColor = newTheme === 'dark' ? '#2D334D' : '#E4E9F7';
        for (let id in Chart.instances) {
          Chart.instances[id].update();
        }
      }
    });
    
    navActions.insertBefore(toggleBtn, navActions.firstChild);
  }
}
