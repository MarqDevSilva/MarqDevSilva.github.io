const SUPPORTED = ['pt', 'en'];
const DEFAULT_LANG = 'pt';
const STORAGE_KEY = 'portfolio-lang';

function getInitialLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && SUPPORTED.includes(saved)) return saved;
  const browser = (navigator.language || '').slice(0, 2).toLowerCase();
  return SUPPORTED.includes(browser) ? browser : DEFAULT_LANG;
}

function resolve(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

async function loadDictionary(lang) {
  const base = document.documentElement.dataset.i18nBase || '';
  const res = await fetch(`${base}i18n/${lang}.json`);
  if (!res.ok) throw new Error(`Failed to load i18n for ${lang}`);
  return res.json();
}

function applyTranslations(dict) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = resolve(dict, el.dataset.i18n);
    if (typeof value === 'string') el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    const value = resolve(dict, key);
    if (typeof value === 'string') el.setAttribute(attr, value);
  });
}

function updateToggle(lang) {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;
  try {
    const dict = await loadDictionary(lang);
    document.documentElement.lang = lang;
    applyTranslations(dict);
    updateToggle(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage(getInitialLang());
});
