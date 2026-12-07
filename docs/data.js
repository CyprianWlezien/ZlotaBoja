const DEFAULT_CATEGORIES = [
  { id: 'creator', title: 'TWÓRCA ROKU', nominees: [{ name: 'NOVA', color: '#ffbf55', video: '' }, { name: 'Kacper K.', color: '#94d9e7', video: '' }, { name: 'Maja.exe', color: '#ff8ca8', video: '' }, { name: 'KRYPTON', color: '#a4d871', video: '' }] },
  { id: 'duo', title: 'NAJLEPSZY DUO', nominees: [{ name: 'P&K', color: '#c2a6ff', video: '' }, { name: 'Foka & Tiki', color: '#ff8f6b', video: '' }, { name: 'Pixel Twins', color: '#8ee3c4', video: '' }, { name: 'ECHO SQUAD', color: '#f5d354', video: '' }] },
  { id: 'game', title: 'GRA ROKU', nominees: [{ name: 'VOID RUNNERS', color: '#8b8cf5', video: '' }, { name: 'MIRAGE', color: '#ed6ca0', video: '' }, { name: 'SILENT NORTH', color: '#78c6d6', video: '' }, { name: 'CLUTCH CITY', color: '#f1b65b', video: '' }] },
  { id: 'moment', title: 'MOMENT ROKU', nominees: [{ name: '1 HP CLUTCH', color: '#ef6d58', video: '' }, { name: 'NIE TEN PRZYCISK', color: '#90d66e', video: '' }, { name: '5:00 AM RAID', color: '#8c9eeb', video: '' }, { name: 'THE COMEBACK', color: '#dc88d7', video: '' }] }
];
function cloneDefaults() { return JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)); }
function getCategories() { try { const saved = JSON.parse(localStorage.getItem('neon-awards-categories')); return Array.isArray(saved) && saved.length ? saved : cloneDefaults(); } catch { return cloneDefaults(); } }
function saveCategories(categories) { localStorage.setItem('neon-awards-categories', JSON.stringify(categories)); }
window.NeonData = { getCategories, saveCategories, cloneDefaults };
