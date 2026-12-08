const resultsUrl = 'https://yruusdxgmuigmfzsewhi.supabase.co/rest/v1/rpc/get_vote_results';
const publicKey = 'sb_publishable_nn7zT5niWF98SYjmCIU1Wg_dJA7p34S';
const list = document.querySelector('#leaders-list');
const status = document.querySelector('#leaders-status');
const categories = NeonData.getCategories();
const publishedCategories = NeonData.cloneDefaults();
const escapeText = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let lastSignature = '';

function youtubeId(value) {
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    const parts = url.pathname.split('/');
    let id = null;
    if (url.hostname === 'youtu.be') id = parts[1];
    else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(url.hostname)) id = ['shorts', 'embed', 'live'].includes(parts[1]) ? parts[2] : url.pathname === '/watch' ? url.searchParams.get('v') : null;
    return /^[\w-]{11}$/.test(id || '') ? id : null;
  } catch { return null; }
}
function player(nominee) {
  if (!nominee || !nominee.video) return '<div class="no-video">Film niedostępny</div>';
  const id = youtubeId(nominee.video);
  if (id) return `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Film: ${escapeText(nominee.name)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  return `<video controls preload="metadata" playsinline aria-label="Film: ${escapeText(nominee.name)}" src="${escapeText(nominee.video)}"${nominee.image ? ` poster="${escapeText(nominee.image)}"` : ''}></video>`;
}
function findNominee(categoryId, name) {
  const normalize = value => String(value || '').trim().toLocaleLowerCase('pl');
  const find = source => source.find(category => category.id === categoryId)?.nominees.find(item => normalize(item.name) === normalize(name));
  const local = find(categories);
  const published = find(publishedCategories);
  const validVideo = nominee => nominee?.video && (/^https?:\/\//i.test(nominee.video) || /^data:video\//i.test(nominee.video));
  return validVideo(local) ? local : published || local;
}
async function updateResults() {
  try {
    const response = await fetch(resultsUrl, { method: 'POST', headers: { apikey: publicKey, 'Content-Type': 'application/json' }, body: '{}' });
    if (!response.ok) throw new Error('Nie udało się pobrać wyników.');
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error('Nieprawidłowa odpowiedź bazy.');
    const signature = JSON.stringify(rows);
    if (signature === lastSignature) { status.textContent = rows.length ? 'Wyniki aktualizują się automatycznie co 10 sekund.' : 'Nie oddano jeszcze żadnych głosów.'; return; }
    lastSignature = signature;
    const groups = new Map();
    for (const row of rows) {
      const votes = Number(row.total_votes);
      if (!Number.isFinite(votes) || votes <= 0) continue;
      if (!groups.has(row.category_id)) groups.set(row.category_id, []);
      groups.get(row.category_id).push(row);
    }
    const ordered = [...groups.entries()].sort((a, b) => {
      const ai = categories.findIndex(category => category.id === a[0]);
      const bi = categories.findIndex(category => category.id === b[0]);
      return (ai < 0 ? Infinity : ai) - (bi < 0 ? Infinity : bi);
    });
    list.innerHTML = ordered.map(([id, entries]) => {
      const max = Math.max(...entries.map(row => Number(row.total_votes)));
      const category = categories.find(item => item.id === id);
      const winners = entries.filter(row => Number(row.total_votes) === max);
      return `<section class="leader-category"><div class="leader-heading"><h2>${escapeText(category?.title || entries[0].category_title)}</h2><span>${winners.length > 1 ? 'REMIS · ' : ''}${max} ${max === 1 ? 'GŁOS' : 'GŁOSÓW'}</span></div><div class="leader-videos">${winners.map(row => { const nominee = findNominee(id, row.nominee_name); return `<article class="leader-card"><div class="leader-player">${player(nominee)}</div><h3>${escapeText(row.nominee_name)}</h3></article>`; }).join('')}</div></section>`;
    }).join('');
    status.textContent = ordered.length ? 'Wyniki aktualizują się automatycznie co 10 sekund.' : 'Nie oddano jeszcze żadnych głosów.';
  } catch (error) { status.textContent = 'Nie udało się pobrać wyników. Sprawdź połączenie i odśwież stronę.'; console.warn(error); }
}
updateResults();
setInterval(updateResults, 10000);
